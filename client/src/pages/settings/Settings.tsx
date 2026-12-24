import Sidebar from "../../components/sidebar/Sidebar";
import lightTheme from "../../assets/icons/theme-light.svg";
import darkTheme from "../../assets/icons/theme-dark.svg";
import systemTheme from "../../assets/icons/theme-system.svg";
import radio from "../../assets/icons/radio.svg";
import selectedRadio from "../../assets/icons/radio-selected.svg";
import styles from "./settings.module.scss";
import authStyles from "../auth/auth.module.scss";

import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../stores/auth.store";
import { nameSchema, emailSchema } from "./settingsSchema";

import UserIcon from "../../components/userIcon/UserIcon";
import { input } from "zod";

const themes = [
  { name: "Light", preview: lightTheme },
  { name: "Dark", preview: darkTheme },
  { name: "System", preview: systemTheme },
];

function Settings() {
  const [error, setError] = useState<string>("");
  const [errors, setErrors] = useState<string[]>([]);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isEmailSent, setIsEmailSent] = useState<boolean>(false);
  const [showEmailPassword, setShowEmailPassword] = useState(false);
  const [emailPassword, setEmailPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const emailFieldsRef = useRef<HTMLDivElement>(null);

  const [isPasswordChanging, setIsPasswordChanging] = useState<boolean>(false);
  const [password, setPassword] = useState<string>("");

  const navigate = useNavigate();

  const clearUser = useAuthStore((state) => state.clearUser);
  const setUser = useAuthStore((state) => state.setUser);

  const userName = useAuthStore((state) => state.user?.name ?? "");
  const userEmail = useAuthStore((state) => state.user?.email ?? "");
  const user = useAuthStore((state) => state.user);

  const [name, setName] = useState<string>(userName);
  const [email, setEmail] = useState<string>(userEmail);

  useEffect(() => {
    if (!showEmailPassword) return;

    function closePasswordOnOutsideClick(event: MouseEvent) {
      if (
        event.target instanceof Node &&
        !emailFieldsRef.current?.contains(event.target)
      ) {
        setShowEmailPassword(false);
      }
    }

    document.addEventListener("click", closePasswordOnOutsideClick, true);
    return () =>
      document.removeEventListener("click", closePasswordOnOutsideClick, true);
  }, [showEmailPassword]);

  async function handleLogout() {
    try {
      const req = await fetch(`/api/auth/logout`, {
        method: "POST",
        credentials: "include",
      });

      if (req.status !== 204) {
        setError("Unable to log out. Please try again.");
        return;
      }

      clearUser();

      navigate("/auth");
    } catch (error) {
      setError("Unable to log out. Please try again.");
    }
  }

  async function saveChanges() {
    setError("");
    setErrors([]);

    try {
      setIsLoading(true);

      // name might be null so instead of "" we get null
      const normalizedName = name.trim() === "" ? null : name.trim();

      const nameResult = nameSchema.safeParse({ name: normalizedName });
      const emailResult = emailSchema.safeParse({ email: email });

      if (!nameResult.success) {
        throw new Error("invalid name");
      }
      if (!emailResult.success) {
        throw new Error("invalid email");
      }

      function fetchData(method: string, data: unknown): RequestInit {
        return {
          method: method,
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        };
      }

      const nameReq = await fetch(
        `/api/account/account-name`,
        fetchData("PATCH", nameResult.data),
      );

      let emailReq;
      if (email !== userEmail) {
        if (!emailPassword) {
          setEmailError(
            "Enter your current password to change your email address.",
          );
          setShowEmailPassword(true);
        } else {
          emailReq = await fetch(
            `/api/account/email/change/request`,
            fetchData("POST", {
              newEmail: emailResult.data.email,
              password: emailPassword,
            }),
          );
        }
      }

      if (emailReq?.ok) {
        setIsEmailSent(true);
      }

      if (emailReq?.ok === false) {
        const res = await emailReq.json();
        setEmailError(res.message);
      }

      const responses = [
        { res: nameReq, message: "Failed to change name" },
        { res: emailReq, message: "Failed to change email" },
      ];

      const newErrors = [];

      // colecting all errors to render them
      for (const response of responses) {
        if (response.res?.ok === false) {
          newErrors.push(response.message);
        }
      }
      console.log(newErrors);

      if (newErrors.length > 0) {
        setErrors(newErrors);
      }

      if (user === null) return;

      const userCopy = {
        ...user,
        name: nameReq.ok ? nameResult.data.name : user.name,
      };

      setUser(userCopy);
    } catch (error) {
      setError("Failed to change name");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className={styles.settings}>
      <Sidebar />

      <div className={styles.content}>
        <header className={styles.header}>
          <div>
            <h1>Settings</h1>
            <p>Manage your account and workspace preferences.</p>
          </div>
          <button
            type="button"
            className={styles.save}
            onClick={() => {
              saveChanges();
            }}
            disabled={isLoading}
            aria-busy={isLoading}
            aria-label="Save changes"
          >
            {isLoading ? (
              <span
                className={authStyles.spinner}
                style={{ display: "block", marginInline: "auto" }}
                aria-hidden="true"
              />
            ) : (
              "Save changes"
            )}
          </button>
        </header>

        <section className={styles.profile}>
          <div>
            <h2>Account &amp; profile</h2>
            <p>Personal workspace</p>
          </div>
          <div>
            <div className={styles.photo}>
              <UserIcon email={userEmail} size={64} />
              <button type="button">Change photo</button>
            </div>
            <div className={styles.fields}>
              <div>
                <label>
                  Display name
                  <input
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                    }}
                  />
                </label>
                {(errors.includes("Failed to change name") ||
                  error === "Failed to change name") && (
                  <p className={styles.error} role="alert">
                    Failed to change name
                  </p>
                )}
              </div>
              <div ref={emailFieldsRef}>
                <label>
                  Email address
                  <input
                    value={email}
                    disabled={isLoading}
                    onFocus={() => setShowEmailPassword(true)}
                    onClick={(e) => {
                      setShowEmailPassword(true);
                      e.currentTarget.select();
                    }}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setIsEmailSent(false);
                      setEmailError("");
                    }}
                  />
                </label>
                {(emailError || errors.includes("Failed to change email")) && (
                  <p
                    className={styles.error}
                    style={{ marginTop: 5 }}
                    role="alert"
                  >
                    {emailError || "Failed to change email"}
                  </p>
                )}
                {showEmailPassword && (
                  <label
                    style={{ display: "block", marginTop: "var(--spacing-md)" }}
                  >
                    Enter your current password to confirm the email change
                    <input
                      type="password"
                      autoComplete="current-password"
                      value={emailPassword}
                      disabled={isLoading}
                      onChange={(e) => {
                        setEmailPassword(e.target.value);
                        setEmailError("");
                      }}
                    />
                  </label>
                )}
                <div role="status">
                  {isEmailSent && (
                    <p>
                      <strong>Check your inbox</strong>
                      <br />
                      We've sent a confirmation link to your new email address.
                      Your current email address will remain unchanged until you
                      confirm the change.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.password}>
          <div>
            <h2>Password</h2>
            <p>Manage your sign-in password.</p>
          </div>
          <div className={styles.actions}>
            {isPasswordChanging ? (
              <input
                type="password"
                className={styles.passwordChange}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
                onClick={(e) => {
                  e.currentTarget.select();
                }}
              />
            ) : (
              <span aria-hidden="true">••••••••••••</span>
            )}
            <button
              type="button"
              onClick={() => {
                setIsPasswordChanging(!isPasswordChanging);
              }}
            >
              Change password
            </button>
          </div>
        </section>

        <section className={styles.appearance}>
          <div>
            <h2>Appearance</h2>
            <p>Choose a workspace theme.</p>
          </div>
          <div className={styles.themes}>
            {themes.map(({ name, preview }) => (
              <button key={name} type="button" aria-pressed={name === "System"}>
                <img src={preview} alt="" />
                <span>
                  <img src={name === "System" ? selectedRadio : radio} alt="" />
                  {name}
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className={styles.subscription}>
          <div>
            <h2>Subscription</h2>
            <p>Your current plan</p>
          </div>
          <div className={styles.actions}>
            <strong>Free</strong>
            <span>Active</span>
            <button type="button">View plans</button>
          </div>
        </section>

        <section className={styles.logout}>
          <div>
            <h2>Log out</h2>
            <p>Sign out of Inkvelo on this device.</p>
          </div>
          <div className={styles.actions}>
            {error && error !== "Failed to change name" && (
              <p className={styles.error} role="alert">
                {error}
              </p>
            )}
            <button type="button" onClick={handleLogout}>
              Log out
            </button>
          </div>
        </section>

        <section className={styles.deletion}>
          <h2>Delete account</h2>
          <div className={styles.actions}>
            <span>Permanently delete your account and files.</span>
            <button type="button">Delete account</button>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Settings;
