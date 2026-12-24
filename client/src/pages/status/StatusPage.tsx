import { Link } from "react-router-dom";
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
        {smallScreen ? (
          <img src={screenImage} alt="" />
        ) : (
          <div className={styles.illustration} aria-hidden="true">
            <div className={`${styles.glassCard} ${styles.rearCard}`} />
            <div className={`${styles.glassCard} ${styles.frontCard}`}>
              <div className={styles.cardBar} />
              <svg className={styles.curve} viewBox="0 0 146 128" fill="none">
                <rect x="1" y="1" width="118" height="118" rx="12"
                  stroke="#A18AE2" strokeDasharray="5 5" />
                <path d="M6 87C29 17 77 0 113 41" stroke="#8C74CA" strokeWidth="3" />
                <path d="M30 40 98 70M80 28l26 13" stroke="#9E88E2" />
                <circle cx="6" cy="87" r="5" fill="white" stroke="#8C74CA" />
                <circle cx="113" cy="41" r="5" fill="white" stroke="#8C74CA" />
                <path d="m111 82 33 17-16 6-6 15z" fill="#C1AFF0"
                  stroke="#675397" strokeWidth="2" />
              </svg>
            </div>
          </div>
        )}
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
