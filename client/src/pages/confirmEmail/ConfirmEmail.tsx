import { useEffect, useRef, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { animateButton } from "../../utils/buttonAnimation";
import { tokenSchema } from "./confirmEmailSchema";
import { useAuthStore } from "../../stores/auth.store";
import styles from "./confirmEmail.module.scss";

function ConfirmEmail() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const requestedToken = useRef<string | null>(null);

  const clearUser = useAuthStore((state) => state.clearUser);

  useEffect(() => {
    async function checkToken() {
      try {
        setIsLoading(true);
        setError("");
        setIsSuccess(false);

        const tokenResult = tokenSchema.safeParse({ token });

        if (!tokenResult.success) {
          setError("Invalid email confirmation link.");
          return;
        }

        const req = await fetch("/api/account/email/change/confirm", {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(tokenResult.data),
        });

        if (req.status === 204) {
          setIsSuccess(true);
          clearUser();
          return;
        }

        const res = await req.json().catch(() => null);

        setError(res?.message || "Failed to confirm email change.");
      } catch {
        setError("Something went wrong. Please try again.");
      } finally {
        setIsLoading(false);
      }
    }

    if (token && requestedToken.current === token) return;

    requestedToken.current = token;

    checkToken();
  }, [token]);

  return (
    <main className={styles.page}>
      {isLoading && (
        <div className={styles.card} role="status">
          <span
            className={`${styles.indicator} ${styles.loading}`}
            aria-hidden="true"
          />
          <h1>Confirming your email</h1>
          <p>Please wait a moment.</p>
        </div>
      )}

      {!isLoading && isSuccess && (
        <div className={styles.card} role="status">
          <span
            className={`${styles.indicator} ${styles.success}`}
            aria-hidden="true"
          />
          <h1>Email successfully changed</h1>
          <p>Your new email address has been confirmed.</p>

          <Link
            className={styles.action}
            to="/auth"
            onClick={(e) => animateButton(e, styles.active)}
          >
            Continue to sign in
          </Link>
        </div>
      )}

      {!isLoading && error && (
        <div className={styles.card} role="alert">
          <span
            className={`${styles.indicator} ${styles.error}`}
            aria-hidden="true"
          >
            !
          </span>
          <h1>Unable to confirm your email</h1>
          <p>{error}</p>

          <Link
            className={styles.action}
            to="/"
            onClick={(e) => animateButton(e, styles.active)}
          >
            Back to Home
          </Link>
        </div>
      )}
    </main>
  );
}

export default ConfirmEmail;
