import { useState } from "react";
import type { FileData } from "../../pages/workspace/files/Files";
import styles from "./renameModal.module.scss";

type RenameModalProps = {
  fileName: string;
  fileId: string;
  onRename: (file: FileData) => void;
  onClose: () => void;
};

function RenameModal({ fileName, fileId, onRename, onClose }: RenameModalProps) {
  const [name, setName] = useState<string>(fileName);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string>("");

  async function renameFile() {
    const trimmedName = name.trim();
    if (isSaving || trimmedName === fileName) return;

    if (!trimmedName || trimmedName.length > 255) {
      setError("Name must be between 1 and 255 characters.");
      return;
    }

    setIsSaving(true);
    setError("");

    try {
      const req = await fetch(`/api/workspace/files/rename`, {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ fileId, name: trimmedName }),
      });

      if (!req.ok) {
        throw new Error("failed to rename file");
      }

      const [updatedFile] = await req.json();
      if (updatedFile?.id !== fileId) {
        throw new Error("failed to rename file");
      }

      onRename(updatedFile);
      onClose();
    } catch {
      setError("failed to rename file");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className={styles.overlay}>
      <form
        className={styles.modal}
        onSubmit={(e) => {
          e.preventDefault();
          renameFile();
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape" && !isSaving) onClose();
        }}
      >
        <div className={styles.header}>
          <h2>Rename</h2>

          <button
            type="button"
            className={styles.closeButton}
            aria-label="Close"
            onClick={onClose}
            disabled={isSaving}
          >
            ×
          </button>
        </div>

        <p className={styles.description}>Enter a new name below.</p>

        <div className={styles.field}>
          <label htmlFor="renameInput">{fileName}</label>

          <input
            type="text"
            id="renameInput"
            placeholder="Enter name"
            value={name}
            autoFocus
            disabled={isSaving}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
            }}
          />
          {error && <p role="alert">{error}</p>}
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.cancelButton}
            onClick={onClose}
            disabled={isSaving}
          >
            Cancel
          </button>

          <button
            type="submit"
            className={styles.saveButton}
            disabled={isSaving || name.trim() === fileName}
          >
            Save changes
          </button>
        </div>
      </form>
    </div>
  );
}

export default RenameModal;
