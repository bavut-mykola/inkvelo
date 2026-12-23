import { useMatch, useSearchParams } from "react-router-dom";
import sidebar from "../sidebar/sidebar.module.scss";
import workspace from "../../pages/workspace/workspace.module.scss";
import settings from "../../pages/settings/settings.module.scss";
import styles from "./protectedRoute.module.scss";

function SidebarSkeleton() {
  return (
    <aside className={sidebar.sidebar} aria-hidden="true">
      <span className={styles.logo} />
      <div className={sidebar.account}>
        <span className={sidebar.avatar} />
        <div className={styles.lines} />
      </div>
      <div className={sidebar.navigation}>
        {["recent", "files", "assets", "trash"].map((item) => (
          <div key={item} className={sidebar.navItem}>
            <span className={styles.line} />
          </div>
        ))}
      </div>
      <div className={sidebar.foldersHeader}>
        <span className={styles.line} />
      </div>
      <div className={sidebar.settings}>
        <span className={styles.line} />
      </div>
    </aside>
  );
}

function SettingsSkeleton() {
  return (
    <div className={settings.content} aria-hidden="true">
      <header className={settings.header}>
        <div className={styles.lines} />
        <div className={styles.control} />
      </header>
      <section className={settings.profile}>
        <div className={styles.lines} />
        <div>
          <div className={settings.photo}>
            <span className={settings.avatar} />
            <div className={styles.control} />
          </div>
          <div className={settings.fields}>
            <div className={styles.field} />
            <div className={styles.field} />
          </div>
        </div>
      </section>
      <section className={settings.password}>
        <div className={styles.lines} />
        <div className={settings.actions}>
          <span className={styles.line} />
          <div className={styles.control} />
        </div>
      </section>
      <section className={settings.appearance}>
        <div className={styles.lines} />
        <div className={settings.themes}>
          {["light", "dark", "system"].map((theme) => (
            <span key={theme} className={styles.theme} />
          ))}
        </div>
      </section>
      {["subscription", "logout", "deletion"].map((row) => (
        <section key={row} className={settings[row]}>
          <div className={styles.lines} />
          <div className={settings.actions}>
            {row !== "logout" && <div className={styles.line} />}
            <div className={styles.control} />
          </div>
        </section>
      ))}
    </div>
  );
}

function PageSkeleton() {
  const isSettings = useMatch("/settings");
  const [params] = useSearchParams();
  const view = params.get("view") || "files";

  return (
    <main
      className={`${isSettings ? settings.settings : workspace.workspace} ${styles.skeleton}`}
      aria-busy="true"
      aria-label={isSettings ? "Loading settings" : "Loading workspace"}
    >
      <SidebarSkeleton />
      {isSettings ? (
        <SettingsSkeleton />
      ) : (
        <div className={workspace.content} data-view={view} aria-hidden="true">
          <span className={`${workspace.viewIcon} ${styles.icon}`} />
          <div className={styles.title} />
          <div className={styles.description} />
          {view !== "trash" && <span className={styles.action} />}
        </div>
      )}
    </main>
  );
}

export default PageSkeleton;
