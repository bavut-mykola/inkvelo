import z from "zod";
import { useAuthStore } from "../../stores/auth.store";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { authSchema } from "./schema";

import styles from "./auth.module.scss";

import { animateButton } from "../../utils/buttonAnimation";
import eyeCloseIcon from "../../assets/icons/eye-close.svg";
import eyeOpenIcon from "../../assets/icons/eye-open.svg";

function Auth() {
  const [isLogIn, setIsLogIn] = useState<boolean>(true);

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [error, setError] = useState({
    emailError: "",
    passwordError: "",
  });
  const [mainError, setMainError] = useState<string>("");

  const [isEyeOpen, setIsEyeOpen] = useState<boolean>(false);

  const setUser = useAuthStore((state) => state.setUser);

  const navigate = useNavigate();

  const submitLabel = isLogIn ? "Log in" : "Sign up";
  const loadingLabel = isLogIn ? "Logging in…" : "Signing up…";

  function switchMode() {
    setIsLogIn(!isLogIn);
    setError({ emailError: "", passwordError: "" });
    setMainError("");
  }

  async function handleAuth() {
    setMainError("");

    try {
      // validating email and password
      const result = authSchema.safeParse({ email, password });

      if (!result.success) {
        const errors = z.flattenError(result.error);

        setError({
          emailError: errors.fieldErrors.email?.[0] ?? "",
          passwordError: errors.fieldErrors.password?.[0] ?? "",
        });

        return;
      }

      setError({
        emailError: "",
        passwordError: "",
      });

      setIsLoading(true);

      let req;

      const fetchData: RequestInit = {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      };

      if (!isLogIn) {
        req = await fetch(`/api/auth/register`, fetchData);
      } else {
        req = await fetch("/api/auth/login", fetchData);
      }

      if (!req.ok) {
        const res = await req.json();

        // showing response error
        setMainError(res.message ?? res[0]?.message ?? "Authentication failed.");

        return;
      }

      // getting user information
      const getUserReq = await fetch(`/api/auth/me`, {
        credentials: "include",
      });

      const res = await getUserReq.json();

      if (!getUserReq.ok) {
        setMainError(res.message);

        return;
      }

      setUser(res);

      setEmail("");
      setPassword("");

      navigate("/workspace");
    } catch {
      setMainError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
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

        <section className={styles.content} aria-labelledby="auth-title">
          <div className={styles.intro} key={isLogIn ? "login" : "signup"}>
            <h1 id="auth-title">
              {isLogIn ? "Welcome back" : "Create an account"}
            </h1>
            <p className={styles.subtitle}>
              {isLogIn
                ? "Log in to your Inkvelo account."
                : "Sign up to create with Inkvelo."}
            </p>
          </div>

          <div className={styles.card}>
            <div className={styles.fields}>
              <label>
                Email
                <input
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email"
                  value={email}
                  aria-invalid={Boolean(error.emailError)}
                  aria-describedby={
                    error.emailError ? "email-error" : undefined
                  }
                  onChange={(e) => {
                    setEmail(e.target.value);
                  }}
                />
              </label>
              {error.emailError && (
                <p id="email-error" className={styles.error} role="alert">
                  {error.emailError}
                </p>
              )}
              <label>
                Password
                <span className={styles.password}>
                  <input
                    type={isEyeOpen ? "text" : "password"}
                    autoComplete={isLogIn ? "current-password" : "new-password"}
                    placeholder="Enter your password"
                    value={password}
                    aria-invalid={Boolean(error.passwordError)}
                    aria-describedby={
                      error.passwordError ? "password-error" : undefined
                    }
                    onChange={(e) => {
                      setPassword(e.target.value);
                    }}
                  />
                  <img
                    src={!isEyeOpen ? eyeCloseIcon : eyeOpenIcon}
                    alt=""
                    onClick={() => setIsEyeOpen(!isEyeOpen)}
                  />
                </span>
              </label>
              {error.passwordError && (
                <p id="password-error" className={styles.error} role="alert">
                  {error.passwordError}
                </p>
              )}
              {mainError && (
                <p className={styles.mainError} role="alert">
                  {mainError}
                </p>
              )}
            </div>

            <button
              className={styles.login}
              type="button"
              disabled={isLoading}
              aria-busy={isLoading}
              onClick={(e) => {
                animateButton(e, styles.active);
                handleAuth();
              }}
            >
              {isLoading && <span className={styles.spinner} aria-hidden="true" />}
              {isLoading ? loadingLabel : submitLabel}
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

            <p className={styles.signup}>
              {isLogIn ? "Don’t have an account?" : "Already have an account?"}
              <button type="button" disabled={isLoading} onClick={switchMode}>
                {isLogIn ? "Sign up" : "Log in"}
              </button>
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
