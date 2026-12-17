import { Link } from "react-router-dom";
import { useState } from "react";

import styles from "./auth.module.scss";

import { animateButton } from "../../utils/buttonAnimation";

function Auth() {
  const [isLogIn, setIsLogIn] = useState<boolean>(true);

  return (
    <main className={styles.auth}>
      <div className={styles.layout}>
        <div className={styles.artwork} aria-hidden="true">
          <span className={styles.pink} />
          <span className={styles.yellow} />
          <span className={styles.purple} />
          <span className={styles.sparkle} />
          <div className={styles.window}>
            <div className={styles.windowBar}>
              <span />
              <span />
              <span />
            </div>
            <div className={styles.selection}>
              <span className={styles.flower}>
                <span />
                <span />
                <span />
                <span />
              </span>
              <span className={styles.handle} />
              <span className={styles.handle} />
              <span className={styles.handle} />
              <span className={styles.handle} />
              <span className={styles.cursor} />
            </div>
          </div>
        </div>

        <section className={styles.content} aria-labelledby="auth-title">
          <h1 id="auth-title">Welcome back</h1>
          <p className={styles.subtitle}>Log in to your Inkvelo account.</p>

          <div className={styles.card}>
            <div className={styles.fields}>
              <label>
                Email
                <input
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email"
                />
              </label>
              <label>
                Password
                <span className={styles.password}>
                  <input
                    type="password"
                    autoComplete="current-password"
                    placeholder="Enter your password"
                  />
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path d="m2 2 20 20M9.9 5.2A11.6 11.6 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-2.4 3.1M6.2 6.2C3.6 8.3 2 12 2 12s4 7 10 7a9.7 9.7 0 0 0 5.8-2.2M9.2 9.2a4 4 0 0 0 5.6 5.6M12 8a4 4 0 0 1 4 4" />
                  </svg>
                </span>
              </label>
            </div>

            <button
              className={styles.login}
              type="button"
              onClick={(e) => animateButton(e, styles.active)}
            >
              {isLogIn ? "Log in" : "Sign up"}
            </button>
            <div className={styles.divider}>or</div>
            <button
              className={styles.google}
              type="button"
              onClick={(e) => animateButton(e, styles.active)}
            >
              <svg aria-hidden="true" viewBox="0 0 48 48">
                <path
                  fill="#EA4335"
                  d="M24 9.5c3.54 0 6.71 1.22 9.2 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
                />
                <path
                  fill="#4285F4"
                  d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.47-4.76 7.17l7.73 6C44.42 38.03 46.98 31.9 46.98 24.55Z"
                />
                <path
                  fill="#34A853"
                  d="M10.53 28.59a14.41 14.41 0 0 0 21.65 7.6l7.73 6C35.75 46 30.36 48 24 48 14.62 48 6.51 42.62 2.56 34.78l7.97-6.19Z"
                />
                <path
                  fill="#FBBC05"
                  d="M2.56 13.22A23.9 23.9 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l7.97-6.19a14.53 14.53 0 0 1 0-9.18l-7.97-6.19Z"
                />
              </svg>
              Continue with Google
            </button>

            <p className={styles.signup} onClick={() => setIsLogIn(!isLogIn)}>
              {isLogIn ? (
                <>
                  {" "}
                  Don’t have an account?{" "}
                  <button type="button">Sign up</button>{" "}
                </>
              ) : (
                <>
                  Already have an acount?{" "}
                  <button type="button">Log in</button>{" "}
                </>
              )}
            </p>
          </div>
          <p className={styles.backHome}>
            <Link to="/">Back to home</Link>
          </p>
        </section>
      </div>
    </main>
  );
}

export default Auth;
