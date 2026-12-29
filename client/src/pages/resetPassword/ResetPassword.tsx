import styles from "../auth/auth.module.scss";
import resetStyles from "./resetPassword.module.scss";

import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

function ResetPassword() {
  const [newPassword, setNewPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  async function chngePassword(password: string) {
    if (!token) return;
    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }
    const fallback = "Failed to reset password. Please try again.";
    setErrorMessage("");
    try {
      const res = await fetch(`/api/auth/change-password`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: password, token: token }),
      });
      if (res.status === 204) {
        setIsSuccess(true);
        return;
      }
      const data = await res.json();
      setErrorMessage(
        typeof data?.message === "string" && data.message.trim()
          ? data.message
          : fallback,
      );
    } catch (error) {
      setErrorMessage(fallback);
    }
  }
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

        <section
          className={styles.content}
          aria-labelledby="reset-password-title"
        >
          <div className={styles.intro}>
            <h1 id="reset-password-title">Reset your password</h1>
            {token && !isSuccess && (
              <p className={styles.subtitle}>
                Enter a new password for your Inkvelo account.
              </p>
            )}
          </div>

          {!token ? (
            <p role="alert" className={styles.mainError}>
              Invalid password reset link.
            </p>
          ) : isSuccess ? (
            <div className={resetStyles.successCard}>
              <p role="status" className={resetStyles.successMessage}>
                Your password has been successfully reset.
              </p>
              <Link to="/auth" className={resetStyles.signIn}>
                Back to sign in
              </Link>
            </div>
          ) : (
          <div className={styles.card}>
            <div className={resetStyles.fields}>
              <label>
                New password
                <input
                  type="password"
                  autoComplete="new-password"
                  placeholder="Enter your new password"
                  value={newPassword}
                  onChange={(event) => setNewPassword(event.target.value)}
                />
              </label>
              <label>
                Confirm new password
                <input
                  type="password"
                  autoComplete="new-password"
                  placeholder="Confirm your new password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                />
              </label>
              {errorMessage && (
                <p role="alert" className={styles.mainError}>
                  {errorMessage}
                </p>
              )}
            </div>

            <button type="button" className={styles.login} onClick={() => chngePassword(newPassword)}>
              Reset password
            </button>
          </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default ResetPassword;
