import type { FileData } from "../files/Files";
import {
  useFoldersStore,
  type FolderData,
} from "../../../stores/folders.store";
import { useState, useEffect } from "react";
import { animateButton } from "../../../utils/buttonAnimation";
import styles from "./trash.module.scss";
import workspaceStyles from "../workspace.module.scss";

import fileStyles from "../files/files.module.scss";
import checkIcon from "../../../assets/icons/check-icon.svg";
import gridIcon from "../../../assets/icons/grid-icon.svg";
import listIcon from "../../../assets/icons/list-icon.svg";
import rotateCvvIcon from "../../../assets/icons/rotate-ccw-icon.svg";
import trashIcon from "../../../assets/icons/trash-icon.svg";
import emptyTrashIcon from "../../../assets/icons/empty-trash.svg";
import folderIcon from "../../../assets/icons/folder-icon-folders.svg";
import moreIcon from "../../../assets/icons/more-icon.svg";

import FileContextMenu from "../../../components/context/fileContetx/FileContextMenu";
import MoveToTrashModal from "../../../components/modal/MoveToTrashModal";

const sortOptions = ["Recently deleted", "Oldest deleted"] as const;

type ContextMenuData = {
  itemId: string;
  type: "file" | "folder";
  x: number;
  y: number;
};

type FileNotice = {
  itemId: string;
  title: string;
  description: string;
};

type ItemToDelete = {
  id: string;
  type: "file" | "folder";
};

function Trash() {
  const [isGrid, setIsGrid] = useState(true);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] =
    useState<(typeof sortOptions)[number]>("Recently deleted");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [files, setFiles] = useState<FileData[]>([]);
  const [folders, setFolders] = useState<FolderData[]>([]);
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [notice, setNotice] = useState<FileNotice | null>(null);
  const [fileToDelete, setFileToDelete] = useState<ItemToDelete | null>(null);
  const [isEmptyTrashModalOpen, setIsEmptyTrashModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (notice === null) return;

    const timer = window.setTimeout(() => setNotice(null), 4000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const query = search.trim().toLowerCase();
  const visibleFiles = files
    .filter((file) => file.name.toLowerCase().includes(query))
    .sort((a, b) => {
      const difference =
        new Date(b.deleted_at ?? 0).getTime() -
        new Date(a.deleted_at ?? 0).getTime();
      return sortBy === "Oldest deleted" ? -difference : difference;
    });

  const [contextMenu, setContextMenu] = useState<null | ContextMenuData>(null);

  const addFolder = useFoldersStore((state) => state.addFolder);

  function openContextMenu(
    e: React.MouseEvent,
    fileId: string,
    type: "file" | "folder",
    index: number,
  ) {
    e.preventDefault();

    let x = e.clientX;
    let y = e.clientY;

    if (!isGrid || (index + 1) % 4 === 0) {
      x = e.clientX - 220;
    }

    if (window.innerHeight - e.clientY < 100) {
      y = e.clientY - 220;
    }

    setContextMenu({ itemId: fileId, type: type, x: x, y: y });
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

  async function getFiles() {
    setError("");
    try {
      const req = await fetch(`/api/workspace/trash/files`, {
        credentials: "include",
      });

      if (!req.ok) {
        throw new Error("Failed to load files");
      }

      const result = await req.json();
      const foldersReq = await fetch("/api/workspace/trash/folders", {
        credentials: "include",
      });

      if (!foldersReq.ok) {
        setError("Failed to load folders");
        return;
      }

      setFolders(await foldersReq.json());
      setFiles(result);
    } catch (error) {
      setError("Failed to load files");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    getFiles();
  }, []);

  if (isLoading) return null;
  if (error) return <p role="alert">{error}</p>;

  async function restoreFile(itemId: string, type: "file" | "folder") {
    try {
      const res = await fetch(
        type === "file"
          ? `/api/workspace/trash/${itemId}`
          : `/api/workspace/trash/folders/${itemId}`,
        {
          method: "POST",
          credentials: "include",
        },
      );

      if (!res.ok) {
        throw new Error("failed to restore file");
      }

      const folder = folders.find((f) => f.id === itemId);

      if (folder && type === "folder") {
        addFolder({ ...folder, deleted_at: null });
      }

      closeContextMenu();
      setNotice({
        itemId,
        title: type === "file" ? "File restored" : "Folder restored",
        description: "You can find it in All Files.",
      });
      getFiles();
    } catch (error) {
      setError("failed to resore file");
      console.log(error);
    }
  }

  const fileNotice = (
    <div className={fileStyles.trashNotice} role="status">
      {notice !== null && (
        <div key={notice.itemId}>
          <img src={checkIcon} alt="" />
          <div>
            <strong>{notice.title}</strong>
            {notice.description}
          </div>
        </div>
      )}
    </div>
  );

  async function deletePemamently(item: ItemToDelete) {
    if (isDeleting) return;
    setIsDeleting(true);

    try {
      const res = await fetch(
        item.type === "file"
          ? `/api/workspace/trash/${item.id}/permanent`
          : `/api/workspace/trash/folders/${item.id}/permanent`,
        {
          method: "DELETE",
          credentials: "include",
        },
      );

      if (!res.ok) {
        throw new Error("Failed to delete file from trash");
      }

      setFileToDelete(null);
      setNotice({
        itemId: item.id,
        title:
          item.type === "file"
            ? "File permanently deleted"
            : "Folder permanently deleted",
        description:
          item.type === "file"
            ? "This file can no longer be restored."
            : "This folder can no longer be restored",
      });
      getFiles();
    } catch (error) {
      setError("Failed to delete file from trash");
      console.log(error);
    } finally {
      setIsDeleting(false);
    }
  }

  async function emptyTrash() {
    if (isDeleting) return;
    setIsDeleting(true);

    try {
      const res = await fetch(`/api/workspace/trash/files/empty`, {
        method: "DELETE",
        credentials: "include",
      });

      if (!res.ok) {
        throw new Error("Failed to empty trash");
      }

      setIsEmptyTrashModalOpen(false);
      getFiles();
    } catch (error) {
      setError("Failed to empty trash");
    } finally {
      setIsDeleting(false);
    }
  }

  async function restoreAllTrash() {
    try {
      const res = await fetch(`/api/workspace/trash/restore/all`, {
        method: "POST",
        credentials: "include",
      });

      if (!res.ok) {
        throw new Error("Failed to restore items from trash");
      }

      folders.forEach((folder) => {
        addFolder({ ...folder, deleted_at: null });
      });
      setNotice({
        itemId: "restore-all",
        title: "All items restored",
        description: "You can find them in All Files.",
      });
      getFiles();
    } catch (error) {
      setError("Failed to restore items from trash");
    }
  }

  return files.length === 0 && folders.length === 0 ? (
    <section
      className={workspaceStyles.content}
      data-view="trash"
      aria-labelledby="trash-heading"
    >
      {fileNotice}
      <img className={workspaceStyles.viewIcon} src={emptyTrashIcon} alt="" />
      <h1 id="trash-heading">Your trash is empty</h1>
      <p className={styles.emptyDescription}>
        Deleted files and folders will appear here.
      </p>
    </section>
  ) : (
    <section
      className={fileStyles.filesContent}
      aria-labelledby="trash-heading"
    >
      {fileNotice}
      <div className={`${fileStyles.toolbar} ${styles.trashToolbar}`}>
        <input
          type="search"
          className={fileStyles.searchInput}
          placeholder="Search files..."
          aria-label="Search files"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className={styles.trashActions}>
          <button
            type="button"
            className={`${fileStyles.newFileButton} ${styles.restoreAllButton}`}
            onClick={(e) => {
              animateButton(e, fileStyles.active);
              restoreAllTrash();
            }}
          >
            <img src={rotateCvvIcon} alt="" />
            Restore all
          </button>
          <button
            type="button"
            className={`${fileStyles.newFileButton} ${styles.emptyTrashButton}`}
            onClick={(e) => {
              animateButton(e, fileStyles.active);
              setIsEmptyTrashModalOpen(true);
            }}
          >
            Empty trash
          </button>
        </div>
      </div>

      <div className={`${fileStyles.filesHeader} ${styles.trashHeader}`}>
        <div>
          <h1 id="trash-heading">Trash</h1>
          <p>Deleted files can be restored within 30 days.</p>
        </div>
        <div className={fileStyles.viewControls}>
          <div
            className={fileStyles.sortDropdown}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget))
                setIsSortOpen(false);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setIsSortOpen(false);
                e.currentTarget.querySelector("button")?.focus();
              }
            }}
          >
            <button
              type="button"
              className={fileStyles.sortButton}
              aria-expanded={isSortOpen}
              onClick={() => setIsSortOpen((open) => !open)}
            >
              <span>{sortBy}</span>
              <span
                className={`${fileStyles.sortArrow} ${isSortOpen ? fileStyles.open : ""}`}
              />
            </button>
            {isSortOpen && (
              <div className={fileStyles.sortMenu}>
                {sortOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={`${fileStyles.sortOption} ${sortBy === option ? fileStyles.selected : ""}`}
                    aria-pressed={sortBy === option}
                    onClick={() => {
                      setSortBy(option);
                      setIsSortOpen(false);
                    }}
                  >
                    <span>{option}</span>
                    {sortBy === option && <img src={checkIcon} alt="" />}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className={fileStyles.viewSwitcher}>
            <button
              type="button"
              className={isGrid ? fileStyles.selected : ""}
              aria-label="Grid view"
              aria-pressed={isGrid}
              onClick={() => setIsGrid(true)}
            >
              <img src={gridIcon} alt="" />
            </button>
            <button
              type="button"
              className={!isGrid ? fileStyles.selected : ""}
              aria-label="List view"
              aria-pressed={!isGrid}
              onClick={() => setIsGrid(false)}
            >
              <img src={listIcon} alt="" />
            </button>
          </div>
        </div>
      </div>

      {folders.length > 0 && (
        <section className={fileStyles.foldersSection}>
          <h2>Folders</h2>
          <div className={fileStyles.foldersGrid}>
            {folders.map((folder, index) => {
              const fileCount = files.filter(
                (file) => file.folder_id === folder.id,
              ).length;

              return (
                <article
                  key={folder.id}
                  className={fileStyles.folderCard}
                  onContextMenu={(e) => {
                    e.stopPropagation();
                    openContextMenu(e, folder.id, "folder", index);
                  }}
                  onDoubleClick={(e) => {
                    e.stopPropagation();
                    openContextMenu(e, folder.id, "folder", index);
                  }}
                >
                  <div className={fileStyles.folderHeader}>
                    <img src={folderIcon} alt="" />
                    <img
                      src={moreIcon}
                      alt=""
                      onClick={(e) => {
                        e.stopPropagation();
                        openContextMenu(e, folder.id, "folder", index);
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
      )}

      <section className={fileStyles.designFilesSection}>
        <h2>Design files</h2>
        {visibleFiles.length === 0 ? (
          <p role="status">No files found.</p>
        ) : (
          <div className={isGrid ? fileStyles.filesGrid : fileStyles.filesList}>
            {!isGrid && (
              <div className={fileStyles.filesListHeader}>
                <span />
                <span>Name</span>
                <span>Deleted</span>
                <span>Size</span>
              </div>
            )}
            {visibleFiles.map((file, index) => {
              const deletedDate = file.deleted_at
                ? new Date(file.deleted_at).toLocaleDateString("en-US")
                : "—";

              return isGrid ? (
                <article
                  key={file.id}
                  className={fileStyles.fileCard}
                  onContextMenu={(e) => {
                    openContextMenu(e, file.id, "file", index);
                  }}
                  onDoubleClick={(e) => {
                    openContextMenu(e, file.id, "file", index);
                  }}
                >
                  <div className={fileStyles.filePreview} />
                  <div className={fileStyles.fileInfo}>
                    <div>
                      <h3>{file.name}</h3>
                      <p>Deleted {deletedDate}</p>
                    </div>
                    <button
                      type="button"
                      className={fileStyles.fileMenuButton}
                      aria-label={`Options for ${file.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        openContextMenu(e, file.id, "file", index);
                      }}
                    >
                      •••
                    </button>
                  </div>
                </article>
              ) : (
                <article
                  key={file.id}
                  className={fileStyles.fileListRow}
                  onContextMenu={(e) => {
                    openContextMenu(e, file.id, "file", index);
                  }}
                  onDoubleClick={(e) => {
                    openContextMenu(e, file.id, "file", index);
                  }}
                >
                  <div className={fileStyles.fileListPreview} />
                  <h3 className={fileStyles.fileListName}>{file.name}</h3>
                  <p className={fileStyles.fileListEdited}>{deletedDate}</p>
                  <span className={fileStyles.fileListSize}>—</span>
                  <button
                    type="button"
                    className={fileStyles.fileMenuButton}
                    aria-label={`Options for ${file.name}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      openContextMenu(e, file.id, "file", index);
                    }}
                  >
                    •••
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </section>
      {contextMenu !== null && (
        <FileContextMenu
          x={contextMenu?.x}
          y={contextMenu?.y}
          items={[
            {
              label: "Restore",
              onClick: () => restoreFile(contextMenu.itemId, contextMenu.type),
              icon: rotateCvvIcon,
            },
            {
              label: "Delete forever",
              onClick: () => {
                setFileToDelete({
                  id: contextMenu.itemId,
                  type: contextMenu.type,
                });
                closeContextMenu();
              },
              danger: true,
              divider: true,
              icon: trashIcon,
            },
          ]}
        />
      )}
      {fileToDelete !== null && (
        <MoveToTrashModal
          permanent
          isDeleting={isDeleting}
          onClose={() => setFileToDelete(null)}
          onConfirm={() => deletePemamently(fileToDelete)}
        />
      )}
      {isEmptyTrashModalOpen && (
        <MoveToTrashModal
          empty
          isDeleting={isDeleting}
          onClose={() => setIsEmptyTrashModalOpen(false)}
          onConfirm={emptyTrash}
        />
      )}
    </section>
  );
}

export default Trash;
