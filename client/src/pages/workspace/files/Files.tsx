import styles from "./files.module.scss";
import workspaceStyles from "../workspace.module.scss";

import filesIcon from "../../../assets/icons/empty-files.svg";
import newItemIcon from "../../../assets/icons/new-item-icon.svg";

import externalLinkIcon from "../../../assets/icons/external-link-icon.svg";
import pencilIcon from "../../../assets/icons/pencil-icon.svg";
import copyIcon from "../../../assets/icons/copy-icon.svg";

import { animateButton } from "../../../utils/buttonAnimation";
import { useState, useEffect } from "react";

import checkIcon from "../../../assets/icons/check-icon.svg";
import gridIcon from "../../../assets/icons/grid-icon.svg";
import listIcon from "../../../assets/icons/list-icon.svg";
import folderIcon from "../../../assets/icons/folder-icon-folders.svg";
import moreIcon from "../../../assets/icons/more-icon.svg";
import trashIcon from "../../../assets/icons/trash-icon.svg";

import FileContextMenu from "../../../components/context/fileContetx/FileContextMenu";
import NameModal from "../../../components/modal/NameModal";
import MoveToTrashModal from "../../../components/modal/MoveToTrashModal";
import openFolderIcon from "../../../assets/icons/folder-open-icon.svg";

import { useFoldersStore } from "../../../stores/folders.store";

export type FileData = {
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

type ContextMenuData = {
  itemId: string;
  type: "file" | "folder";
  x: number;
  y: number;
};

type RenamingFileData = {
  id: string;
  name: string;
  type: "file" | "folder";
};

type FileToTrashData = {
  id: string;
  type: "file" | "folder";
};

function Files() {
  const [error, setError] = useState<string>("");

  const [files, setFiles] = useState<FileData[]>([]);

  async function createFile() {
    setError("");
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
    setError("");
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

  const [contextMenu, setContextMenu] = useState<null | ContextMenuData>(null);
  const [fileToTrash, setFileToTrash] = useState<FileToTrashData | null>(null);
  const [trashedFileId, setTrashedFileId] = useState<FileToTrashData | null>(
    null,
  );

  useEffect(() => {
    if (trashedFileId === null) return;

    const timer = window.setTimeout(() => setTrashedFileId(null), 4000);
    return () => window.clearTimeout(timer);
  }, [trashedFileId]);

  function closeTrashModal() {
    setFileToTrash(null);
  }

  function openContextMenu(
    e: React.MouseEvent,
    itemId: string,
    type: "file" | "folder",
  ) {
    e.preventDefault();

    let x = e.clientX;
    let y = e.clientY;

    if (window.innerWidth - e.clientX < 220) {
      x = e.clientX - 220;
    }

    if (window.innerHeight - e.clientY < 220) {
      y = e.clientY - 220;
    }

    setContextMenu({ itemId: itemId, type: type, x: x, y: y });
  }

  function closeContextMenu() {
    setContextMenu(null);
  }

  useEffect(() => {
    if (contextMenu !== null) {
      document.addEventListener("click", closeContextMenu);
      document.addEventListener("scroll", closeContextMenu);

      return () => {
        document.removeEventListener("click", closeContextMenu);
        document.removeEventListener("scroll", closeContextMenu);
      };
    }
  }, [contextMenu]);

  const [renamingFile, setRenamingFile] = useState<RenamingFileData | null>(
    null,
  );

  function openRenameModal() {
    if (contextMenu === null) return;

    const item =
      contextMenu.type === "file"
        ? files.find((f) => f.id === contextMenu.itemId)
        : folders.find((f) => f.id === contextMenu.itemId);

    if (!item) return;

    setRenamingFile({ id: item.id, name: item.name, type: contextMenu.type });

    closeContextMenu();
  }

  function updateFile(updatedFile: FileData) {
    setFiles((prevFiles) =>
      prevFiles.map((file) =>
        file.id === updatedFile.id ? updatedFile : file,
      ),
    );
  }

  async function renameFile(name: string) {
    if (renamingFile === null) {
      throw new Error("No file selected for renaming");
    }

    const req = await fetch(
      renamingFile.type === "file"
        ? `/api/workspace/files/rename`
        : `/api/workspace/folders/rename`,
      {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(
          renamingFile.type === "file"
            ? { fileId: renamingFile.id, name }
            : { folderId: renamingFile.id, name },
        ),
      },
    );

    if (!req.ok) {
      if (req.status === 409) {
        throw new Error("File with this name already exists");
      }

      throw new Error("Failed to rename file");
    }

    const [updatedItem] = await req.json();

    if (updatedItem?.id !== renamingFile.id) {
      throw new Error("Failed to rename file");
    }

    if (renamingFile.type === "file") {
      updateFile(updatedItem);
    } else {
      updateFolder(updatedItem);
    }
  }

  function closeSort(e: MouseEvent) {
    const container = document.querySelector(`.${styles.sortDropdown}`);

    if (
      container &&
      e.target instanceof Node &&
      !container.contains(e.target)
    ) {
      setIsSortOpen(false);
    }
  }

  useEffect(() => {
    if (isSortOpen) {
      document.addEventListener("click", closeSort);
    }

    return () => {
      document.removeEventListener("click", closeSort);
    };
  }, [isSortOpen]);

  function doSorting(files: FileData[], sortMethod: string) {
    let sortedFiles;
    const filesCopy = [...files];

    sortMethod === "oldest"
      ? (sortedFiles = filesCopy.sort(
          (a, b) =>
            new Date(a.created_at).getTime() - new Date(b.created_at).getTime(),
        ))
      : sortMethod === "newest"
        ? (sortedFiles = filesCopy.sort(
            (a, b) =>
              new Date(b.created_at).getTime() -
              new Date(a.created_at).getTime(),
          ))
        : sortMethod === "last_opened_at"
          ? (sortedFiles = filesCopy.sort(
              (a, b) =>
                new Date(b.last_opened_at ?? 0).getTime() -
                new Date(a.last_opened_at ?? 0).getTime(),
            ))
          : sortMethod === "updated_at"
            ? (sortedFiles = filesCopy.sort(
                (a, b) =>
                  new Date(b.updated_at).getTime() -
                  new Date(a.updated_at).getTime(),
              ))
            : (sortedFiles = filesCopy);

    return sortedFiles;
  }

  const sortedFiles = doSorting(files, sortBy);

  const [isGrid, setIsGrid] = useState<boolean>(true);

  const folders = useFoldersStore((state) => state.folders);
  const updateFolder = useFoldersStore((state) => state.updateFolder);
  const addFolder = useFoldersStore((state) => state.addFolder);
  const removeFolder = useFoldersStore((state) => state.removeFolder);

  async function duplicate(itemId: string, type: "file" | "folder") {
    setError("");
    try {
      const req = await fetch(
        type === "file"
          ? `/api/workspace/files/duplicate`
          : `/api/workspace/folders/duplicate`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(
            type === "file" ? { fileId: itemId } : { folderId: itemId },
          ),
        },
      );

      if (!req.ok) {
        throw new Error("failed to duplicate file");
      }

      const duplicateResult = await req.json();

      if (type === "file") {
        setFiles([...files, duplicateResult]);
      } else {
        addFolder(duplicateResult);
      }
    } catch (error) {
      setError("failed to duplicate file");
    }
  }

  async function moveToTrash(fileId: FileToTrashData) {
    setError("");
    try {
      const res = await fetch(
        fileId.type === "file"
          ? `/api/workspace/trash/${fileId.id}`
          : `/api/workspace/trash/folders/${fileId.id}`,
        {
          method: "DELETE",
          credentials: "include",
        },
      );

      if (!res.ok) {
        setError("Failed to move file to trash");
        throw new Error("Failed to move file to trash");
      }

      if (fileId.type === "folder") {
        removeFolder(fileId.id);
      }

      getFiles();
      closeTrashModal();
      setTrashedFileId(fileId);
    } catch (error) {
      console.log(error);
      setError("Failed to move file to trash");
    }
  }

  const trashNotice = (
    <div
      className={styles.trashNotice}
      role={error ? "alert" : "status"}
      style={error ? { zIndex: 201 } : undefined}
    >
      {error && <div style={{ color: "var(--color-danger)" }}>{error}</div>}
      {trashedFileId !== null && (
        <div key={trashedFileId.id}>
          <img src={checkIcon} alt="" />
          <div>
            {trashedFileId.type === "file"
              ? "File moved to trash"
              : "Folder moved to trash"}
          </div>
        </div>
      )}
    </div>
  );

  return files.length === 0 ? (
    <section
      className={workspaceStyles.content}
      aria-labelledby="files-heading"
    >
      {trashNotice}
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
      {trashNotice}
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
              className={isGrid ? styles.selected : ""}
              aria-label="Grid view"
              onClick={() => {
                if (!isGrid) {
                  setIsGrid(true);
                }
              }}
            >
              <img src={gridIcon} alt="" />
            </button>

            <button
              type="button"
              className={!isGrid ? styles.selected : ""}
              aria-label="List view"
              onClick={() => {
                if (isGrid) {
                  setIsGrid(false);
                }
              }}
            >
              <img src={listIcon} alt="" />
            </button>
          </div>
        </div>
      </div>

      <section className={styles.foldersSection}>
        <h2>Folders</h2>

        <div className={styles.foldersGrid}></div>
        <div className={styles.foldersGrid}>
          {folders.map((folder) => {
            const fileCount = files.filter(
              (file) => file.folder_id === folder.id,
            ).length;

            return (
              <article key={folder.id} className={styles.folderCard}>
                <div className={styles.folderHeader}>
                  <img src={folderIcon} alt="" />
                  <img
                    src={moreIcon}
                    alt=""
                    onClick={(e) => {
                      e.stopPropagation();
                      openContextMenu(e, folder.id, "folder");
                    }}
                  />
                </div>
                <h3>{folder.name}</h3>
                <p>
                  {fileCount} {fileCount === 1 ? "file" : "files"}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className={styles.designFilesSection}>
        <h2>Design files</h2>
        {isGrid ? (
          <div className={styles.filesGrid}>
            {sortedFiles.map((file) => (
              <article
                key={file.id}
                className={styles.fileCard}
                onContextMenu={(e) => {
                  openContextMenu(e, file.id, "file");
                }}
                onDoubleClick={(e) => {
                  openContextMenu(e, file.id, "file");
                }}
              >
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
                    onClick={(e) => {
                      e.stopPropagation();
                      openContextMenu(e, file.id, "file");
                    }}
                  >
                    •••
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className={styles.filesList}>
            <div className={styles.filesListHeader}>
              <span></span>
              <span>Name</span>
              <span>Edited</span>
              <span>Size</span>
              <span></span>
            </div>

            {sortedFiles.map((file) => (
              <article
                key={file.id}
                className={styles.fileListRow}
                onContextMenu={(e) => {
                  openContextMenu(e, file.id, "file");
                }}
                onDoubleClick={(e) => {
                  openContextMenu(e, file.id, "file");
                }}
              >
                <div className={styles.fileListPreview}></div>

                <h3 className={styles.fileListName}>{file.name}</h3>

                <p className={styles.fileListEdited}>
                  {new Date(file.updated_at).toLocaleDateString("en-US")}
                </p>

                <span className={styles.fileListSize}>—</span>

                <button
                  type="button"
                  className={styles.fileMenuButton}
                  aria-label={`Options for ${file.name}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    openContextMenu(e, file.id, "file");
                  }}
                >
                  •••
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
      {contextMenu !== null && (
        <FileContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          items={
            contextMenu.type === "file"
              ? [
                  {
                    label: "Open",
                    icon: externalLinkIcon,
                    onClick: () => {},
                  },
                  {
                    label: "Rename",
                    icon: pencilIcon,
                    onClick: openRenameModal,
                  },
                  {
                    label: "Duplicate",
                    icon: copyIcon,
                    onClick: () =>
                      duplicate(contextMenu.itemId, contextMenu.type),
                  },
                  {
                    label: "Move to trash",
                    icon: trashIcon,
                    onClick: () => {
                      closeContextMenu();
                      setFileToTrash({
                        id: contextMenu.itemId,
                        type: contextMenu.type,
                      });
                    },
                    danger: true,
                    divider: true,
                  },
                ]
              : [
                  { label: "Open", icon: openFolderIcon, onClick: () => {} },
                  {
                    label: "Rename",
                    icon: pencilIcon,
                    onClick: openRenameModal,
                  },
                  {
                    label: "Duplicate",
                    icon: copyIcon,
                    onClick: () =>
                      duplicate(contextMenu.itemId, contextMenu.type),
                  },
                  {
                    label: "Move to trash",
                    icon: trashIcon,
                    onClick: () => {
                      closeContextMenu();
                      setFileToTrash({
                        id: contextMenu.itemId,
                        type: contextMenu.type,
                      });
                    },
                    danger: true,
                    divider: true,
                  },
                ]
          }
        />
      )}
      {fileToTrash !== null && (
        <MoveToTrashModal
          onClose={closeTrashModal}
          onConfirm={() => moveToTrash(fileToTrash)}
        />
      )}
      {renamingFile !== null && (
        <NameModal
          title="Rename"
          description="Enter a new name below."
          buttonText="Save changes"
          label={renamingFile.name}
          initialName={renamingFile.name}
          onSubmit={renameFile}
          onClose={() => setRenamingFile(null)}
        />
      )}
    </section>
  );
}

export default Files;
