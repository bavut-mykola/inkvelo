import { Link } from "react-router-dom";

import styles from "./Navbar.module.scss";

import { animateButton } from "../../utils/buttonAnimation";
import { useAuthStore } from "../../stores/auth.store";
import { useGetStarted } from "../../hooks/useGetStarted";

function Navbar() {
  const user = useAuthStore((state) => state.user);

  const getStarted = useGetStarted();

  return (
    <header className={styles.header}>
      <div className={styles.linkBox}>
        <Link to={"/"}>inkvelo.</Link>
      </div>

      <nav className={styles.navLinks}>
        <a href="/features" className={styles.navLink}>
          features
        </a>
        <a href="/showcase" className={styles.navLink}>
          showcase
        </a>
        <a href="/showcase" className={styles.navLink}>
          resources
        </a>
      </nav>

      <div className={styles.navButtonsBlock}>
        {!user && (
          <Link
            to={"/auth"}
            onClick={(e) => animateButton(e, styles.active)}
            className={styles.logInBtn}
          >
            log in
          </Link>
        )}
        <button
          onClick={(e) => {
            animateButton(e, styles.active);
            getStarted();
          }}
          className={styles.startBtn}
        >
          get started
        </button>
      </div>
    </header>
  );
}

export default Navbar;
