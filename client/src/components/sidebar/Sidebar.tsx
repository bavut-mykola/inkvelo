import { Link, NavLink } from "react-router-dom";

import UserIcon from "../userIcon/UserIcon";
import { useAuthStore } from "../../stores/auth.store";

import clockIcon from "../../assets/icons/clock-icon-.svg";
import filesIcon from "../../assets/icons/files-icon.svg";
import imageIcon from "../../assets/icons/image-icon.svg";
import trashIcon from "../../assets/icons/trash-icon.svg";
import folderIcon from "../../assets/icons/folder-icon.svg";
import moreIcon from "../../assets/icons/more-icon.svg";
import addFolderIcon from "../../assets/icons/add-folder-icon.svg";
import settingsIcon from "../../assets/icons/settings-icon.svg";
import styles from "./sidebar.module.scss";

const navigation = [
  { view: "recent", label: "Recent", icon: clockIcon },
  { view: "files", label: "All Files", icon: filesIcon },
  { view: "assets", label: "My Assets", icon: imageIcon },
  { view: "trash", label: "Trash", icon: trashIcon },
] as const;

export type WorkspaceView = (typeof navigation)[number]["view"];

type SidebarProps = {
  folders?: string[];
  activeView?: WorkspaceView;
};

function Sidebar({ folders = [], activeView }: SidebarProps) {
  const userEmail = useAuthStore((state) => state.user?.email ?? "");
  return (
    <aside className={styles.sidebar}>
      <Link to={"/"} className={styles.logo}>
        inkvelo.
      </Link>

      <div className={styles.account}>
        <UserIcon email={userEmail} size={32} />
        <div>
          <p>My account</p>
          <p className={styles.accountSubtitle}>Personal Workspace</p>
        </div>
      </div>

      <nav className={styles.navigation} aria-label="Workspace">
        {navigation.map(({ view, label, icon }) => (
          <Link
            key={view}
            to={`/workspace?view=${view}`}
            className={styles.navItem}
            aria-current={activeView === view ? "page" : undefined}
          >
            <img src={icon} alt="" />
            {label}
          </Link>
        ))}
      </nav>

      <section className={styles.folders} aria-labelledby="workspace-folders">
        <div className={styles.foldersHeader}>
          <h3 id="workspace-folders">Folders</h3>
          <button
            type="button"
            className={styles.iconButton}
            aria-label="Add folder"
          >
            <img src={addFolderIcon} alt="" />
          </button>
        </div>
        {folders.map((folder) => (
          <div key={folder} className={styles.folder}>
            <img src={folderIcon} alt="" />
            {folder}
            <button
              type="button"
              className={styles.iconButton}
              aria-label={`More options for ${folder}`}
            >
              <img src={moreIcon} alt="" />
            </button>
          </div>
        ))}
      </section>

      <div className={styles.settings}>
        <NavLink to="/settings" className={styles.navItem}>
          <img src={settingsIcon} alt="" />
          Settings
        </NavLink>
      </div>
    </aside>
  );
}

export default Sidebar;
