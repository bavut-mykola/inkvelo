import { Link } from "react-router-dom";
import notFoundImage from "../../assets/icons/page-not-found.svg";
import screenImage from "../../assets/icons/larger-screen.svg";
import styles from "./statusPage.module.scss";

type StatusPageProps = {
  variant: "notFound" | "smallScreen";
};

function StatusPage({ variant }: StatusPageProps) {
  const smallScreen = variant === "smallScreen";

  return (
    <main className={`${styles.page} ${styles[variant]}`}>
      <Link to="/" className={styles.logo}>
        inkvelo.
      </Link>
      <section className={styles.content} aria-labelledby="status-title">
        <img src={smallScreen ? screenImage : notFoundImage} alt="" />
        <h1 id="status-title">
          {smallScreen ? (
            <>
              A larger screen
              <br />
              is needed
            </>
          ) : (
            <>
              <span>404</span>
              Page not found
            </>
          )}
        </h1>
        <p>
          {smallScreen
            ? "Open the Inkvelo editor on a computer or switch to a larger display."
            : "The page may have moved or the link may be incorrect."}
        </p>
        {!smallScreen && (
          <Link to="/" className={styles.home}>
            Back to Home
          </Link>
        )}
      </section>
    </main>
  );
}

export default StatusPage;
