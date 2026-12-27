import { useState } from "react";
import styles from "./renameModal.module.scss";

type NameModalProps = {
  title: string;
  description: string;
  buttonText: string;
  label: string;
  initialName: string;
  onSubmit: (name: string) => Promise<void>;
  onClose: () => void;
};

function NameModal({
  title,
  description,
  buttonText,
  label,
  initialName,
  onSubmit,
  onClose,
}: NameModalProps) {
  const [name, setName] = useState<string>(initialName);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string>("");

  async function handleSubmit() {
    const trimmedName = name.trim();
    if (isSaving || trimmedName === initialName) return;

    if (!trimmedName || trimmedName.length > 255) {
      setError("Name must be between 1 and 255 characters.");
      return;
    }

    setIsSaving(true);
    setError("");

    try {
      await onSubmit(trimmedName);
      onClose();
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Failed to save changes");
      }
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
          handleSubmit();
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape" && !isSaving) onClose();
        }}
      >
        <div className={styles.header}>
          <h2>{title}</h2>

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

        <p className={styles.description}>{description}</p>

        <div className={styles.field}>
          <label htmlFor="renameInput">{label}</label>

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
            disabled={isSaving || name.trim() === initialName}
          >
            {buttonText}
          </button>
        </div>
      </form>
    </div>
  );
}

export default NameModal;
