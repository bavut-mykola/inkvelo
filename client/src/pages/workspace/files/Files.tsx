import styles from "./files.module.scss";
import workspaceStyles from "../workspace.module.scss";

import filesIcon from "../../../assets/icons/empty-files.svg";
import newItemIcon from "../../../assets/icons/new-item-icon.svg";
import { animateButton } from "../../../utils/buttonAnimation";
import { useState, useEffect } from "react";

import checkIcon from "../../../assets/icons/check-icon.svg";
import gridIcon from "../../../assets/icons/grid-icon.svg";
import listIcon from "../../../assets/icons/list-icon.svg";

type FileData = {
  id: string;
  account_id: string;
  folder_id: string | null;
  name: string;
  document: Record<string, unknown>;
  created_at: string;
  updated_at: string;
  last_opened_at: string | null;
  deleted_at: string | null;
};

function Files() {
  const [error, setError] = useState<string>("");

  const [files, setFiles] = useState<FileData[]>([]);

  async function createFile() {
    try {
      const req = await fetch(`/api/workspace/files`, {
        method: "POST",
        credentials: "include",
      });

      if (!req.ok) {
        throw new Error("failed to crate file");
      }

      const result = await req.json();

      console.log(result);
      setFiles([...files, result]);
    } catch (error) {
      setError("failed to create file");
    }
  }

  async function getFiles() {
    try {
      const req = await fetch(`/api/workspace/files`, {
        credentials: "include",
      });

      if (!req.ok) {
        throw new Error("Failed to load files");
      }

      const result = await req.json();
      setFiles(result);
    } catch (error) {
      setError("Failed to load files");
    }
  }

  useEffect(() => {
    getFiles();
  }, []);

  const [isSortOpen, setIsSortOpen] = useState(false);
  const [sortBy, setSortBy] = useState("updated_at");

  const sortOptions = [
    { value: "updated_at", label: "Last modified" },
    { value: "last_opened_at", label: "Last opened" },
    { value: "newest", label: "Newest first" },
    { value: "oldest", label: "Oldest first" },
  ];

  return files.length === 0 ? (
    <section
      className={workspaceStyles.content}
      aria-labelledby="files-heading"
    >
      <img className={workspaceStyles.viewIcon} src={filesIcon} alt="" />

      <h1 id="files-heading">No design files yet</h1>

      <p>Create your first design file to get started.</p>

      <button
        type="button"
        className={workspaceStyles.newFileButton}
        onClick={(e) => {
          animateButton(e, workspaceStyles.active);
          createFile();
        }}
      >
        <img src={newItemIcon} alt="" />
        New design file
      </button>
    </section>
  ) : (
    <section className={styles.filesContent} aria-labelledby="files-heading">
      <div className={styles.toolbar}>
        <input
          type="search"
          className={styles.searchInput}
          placeholder="Search files and folders..."
          aria-label="Search files and folders"
        />

        <button
          type="button"
          className={styles.newFileButton}
          onClick={(e) => {
            animateButton(e, styles.active);
            createFile();
          }}
        >
          <img src={newItemIcon} alt="" />
          New design file
        </button>
      </div>

      <div className={styles.filesHeader}>
        <div>
          <h1 id="files-heading">All files</h1>
          <p>Manage your design files and folders.</p>
        </div>

        <div className={styles.viewControls}>
          <div className={styles.sortDropdown}>
            <button
              type="button"
              className={styles.sortButton}
              aria-expanded={isSortOpen}
              onClick={() => setIsSortOpen((prev) => !prev)}
            >
              <span>
                {sortOptions.find((option) => option.value === sortBy)?.label}
              </span>

              <span
                className={`${styles.sortArrow} ${
                  isSortOpen ? styles.open : ""
                }`}
              />
            </button>

            {isSortOpen && (
              <div className={styles.sortMenu}>
                {sortOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    className={`${styles.sortOption} ${
                      sortBy === option.value ? styles.selected : ""
                    }`}
                    onClick={() => {
                      setSortBy(option.value);
                      setIsSortOpen(false);
                    }}
                  >
                    <span>{option.label}</span>

                    {sortBy === option.value && <img src={checkIcon} alt="" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className={styles.viewSwitcher}>
            <button
              type="button"
              className={styles.selected}
              aria-label="Grid view"
            >
              <img src={gridIcon} alt="" />
            </button>

            <button type="button" aria-label="List view">
              <img src={listIcon} alt="" />
            </button>
          </div>
        </div>
      </div>

      <section className={styles.foldersSection}>
        <h2>Folders</h2>

        <div className={styles.foldersGrid}></div>
      </section>

      <section className={styles.designFilesSection}>
        <h2>Design files</h2>

        <div className={styles.filesGrid}>
          {files.map((file) => (
            <article key={file.id} className={styles.fileCard}>
              <div className={styles.filePreview}></div>

              <div className={styles.fileInfo}>
                <div>
                  <h3>{file.name}</h3>

                  <p>
                    Edited{" "}
                    {new Date(file.updated_at).toLocaleDateString("en-US")}
                  </p>
                </div>

                <button
                  type="button"
                  className={styles.fileMenuButton}
                  aria-label={`Options for ${file.name}`}
                >
                  •••
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}

export default Files;
