import { Navigate, useLocation, useSearchParams } from "react-router-dom";
import filesIcon from "../../assets/icons/empty-files.svg";
import recentIcon from "../../assets/icons/empty-recent.svg";
import assetsIcon from "../../assets/icons/empty-assets.svg";
import trashIcon from "../../assets/icons/empty-trash.svg";
import newItemIcon from "../../assets/icons/new-item-icon.svg";
import styles from "./workspace.module.scss";
import fileStyles from "./files/files.module.scss";
import Sidebar, { type WorkspaceView } from "../../components/sidebar/Sidebar";
import { animateButton } from "../../utils/buttonAnimation";
import { useFoldersStore } from "../../stores/folders.store";

import Files from "./files/Files";
import Trash from "./trash/Trash";

import { useEffect, useState } from "react";

const views = {
  files: {
    icon: filesIcon,
    title: "No design files yet",
    description: "Create your first design file to get started.",
    action: "New design file",
  },
  recent: {
    icon: recentIcon,
    title: "No recent files",
    description: "Your recently opened files will appear here.",
    action: "New design file",
  },
  assets: {
    icon: assetsIcon,
    title: "No assets yet",
    description: "Upload your first asset to build your personal library.",
    action: "Add new asset",
  },
  trash: {
    icon: trashIcon,
    title: "Your trash is empty",
    description: "Deleted files and folders will appear here.",
    action: null,
  },
};

function Workspace() {
  const { hash } = useLocation();
  const [params] = useSearchParams();
  const view = params.get("view");
  const activeView: WorkspaceView =
    view === "recent" || view === "assets" || view === "trash" ? view : "files";

  const { icon, title, description, action } = views[activeView];

  const [error, setError] = useState<string>("");

  const setFolders = useFoldersStore((state) => state.setFolders);

  async function loadFolders() {
    try {
      const req = await fetch(`/api/workspace/folders`, {
        credentials: "include",
      });

      if (!req.ok) {
        throw new Error("failed to load folders");
      }

      const result = await req.json();

      setFolders(result);
    } catch (error) {
      setError("Failed to load folders");
    }
  }

  useEffect(() => {
    loadFolders();
  }, []);

  if (view !== activeView) {
    const search = new URLSearchParams(params);
    search.set("view", activeView);
    return <Navigate replace to={{ search: search.toString(), hash }} />;
  }

  return (
    <main className={styles.workspace}>
      <Sidebar activeView={activeView} />
      {error && (
        <div
          className={fileStyles.trashNotice}
          role="alert"
          style={{ top: "auto", bottom: "var(--spacing-lg)" }}
        >
          <div style={{ color: "var(--color-danger)" }}>{error}</div>
        </div>
      )}

      {activeView === "files" ? (
        <Files />
      ) : activeView === "trash" ? (
        <Trash />
      ) : (
        <section
          className={styles.content}
          data-view={activeView}
          aria-labelledby="workspace-heading"
        >
          <img className={styles.viewIcon} src={icon} alt="" />
          <h1 id="workspace-heading">{title}</h1>
          <p>{description}</p>
          {action && (
            <button
              type="button"
              className={styles.newFileButton}
              onClick={(e) => animateButton(e, styles.active)}
            >
              <img src={newItemIcon} alt="" />
              {action}
            </button>
          )}
        </section>
      )}
    </main>
  );
}

export default Workspace;
