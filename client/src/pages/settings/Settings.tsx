import Sidebar from "../../components/sidebar/Sidebar";
import ResetPasswordModal from "../../components/modal/ResetPasswordModal";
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
import { nameSchema, emailSchema, passwordSchema } from "./settingsSchema";

import { useThemeStore } from "../../stores/theme.store";
import type { Theme } from "../../stores/theme.store";

import UserIcon from "../../components/userIcon/UserIcon";

const incorrectCurrentPassword = "Current password is incorrect.";
const emailPasswordRequired =
  "Enter your current password to change your email address.";

type ThemeOption = {
  name: string;
  preview: string;
  value: Theme;
};

const themes: ThemeOption[] = [
  { name: "Light", preview: lightTheme, value: "light" },
  { name: "Dark", preview: darkTheme, value: "dark" },
  { name: "System", preview: systemTheme, value: "system" },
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
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [password, setPassword] = useState<string>("");
  const [passwordError, setPasswordError] = useState<string>("");

  const [currentPassword, setCurrentPassword] = useState<string>("");
  const [curPassError, setCurPassError] = useState<string>("");

  const navigate = useNavigate();

  const clearUser = useAuthStore((state) => state.clearUser);
  const setUser = useAuthStore((state) => state.setUser);

  const userName = useAuthStore((state) => state.user?.name ?? "");
  const userEmail = useAuthStore((state) => state.user?.email ?? "");
  const user = useAuthStore((state) => state.user);

  const [name, setName] = useState<string>(userName);
  const [email, setEmail] = useState<string>(userEmail);
  const emailPasswordError =
    emailError === emailPasswordRequired ||
    emailError === incorrectCurrentPassword
      ? emailError
      : "";
  const nameFieldError = errors.find(
    (message) =>
      message === "Invalid display name." ||
      message === "Failed to change name",
  );
  const emailFieldError = emailPasswordError ? "" : emailError;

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

  const photoInputRef = useRef<HTMLInputElement>(null);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  useEffect(() => {
    if (!avatarPreview) return;

    return () => {
      URL.revokeObjectURL(avatarPreview);
    };
  }, [avatarPreview]);

  async function saveChanges() {
    setError("");
    setErrors([]);
    setEmailError("");
    setCurPassError("");
    setPasswordError("");

    try {
      setIsLoading(true);

      // name might be null so instead of "" we get null
      const normalizedName = name.trim() === "" ? null : name.trim();

      const nameResult = nameSchema.safeParse({ name: normalizedName });
      const emailResult = emailSchema.safeParse({ email: email });
      const passwordResult = passwordSchema.safeParse(password);

      if (!nameResult.success) {
        setErrors(["Invalid display name."]);
        return;
      }
      if (!emailResult.success) {
        setEmailError("Invalid email address.");
        return;
      }
      if (isPasswordChanging && !passwordResult.success) {
        setPasswordError(
          passwordResult.error.issues[0]?.message ?? "Invalid password.",
        );
        return;
      }

      if (isPasswordChanging && !currentPassword) {
        setCurPassError("Confirm your current password");
        return;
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
          setEmailError(emailPasswordRequired);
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

      let passwordReq;
      if (password) {
        passwordReq = await fetch(
          `/api/account/password/change`,
          fetchData("PATCH", {
            currentPassword: currentPassword,
            newPassword: passwordResult.data,
          }),
        );
      }

      let avatarUrl = user?.avatar_url ?? null;
      if (avatarFile) {
        const formData = new FormData();
        formData.append("avatar", avatarFile);

        const avatarReq = await fetch("/api/account/avatar", {
          method: "POST",
          credentials: "include",
          body: formData,
        });

        if (!avatarReq.ok) {
          throw new Error("Failed to upload avatar");
        }

        avatarUrl = await avatarReq.json();
      }

      if (emailReq?.ok) {
        setIsEmailSent(true);
      }
      if (emailReq?.ok === false) {
        const res = await emailReq.json().catch(() => null);
        if (emailReq.status === 401 && res?.message === "invalid data") {
          setEmailError(incorrectCurrentPassword);
          setShowEmailPassword(true);
        } else {
          setEmailError(res?.message || "Failed to change email");
        }
      }
      if (passwordReq?.ok) {
        clearUser();
        navigate("/auth");
      }
      if (passwordReq?.ok === false) {
        const res = await passwordReq.json().catch(() => null);
        if (
          passwordReq.status === 401 &&
          res?.message === "Incorrect password"
        ) {
          setCurPassError(incorrectCurrentPassword);
        } else {
          setPasswordError(res?.message || "Failed to change password.");
        }
      }

      const responses = [{ res: nameReq, message: "Failed to change name" }];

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
        avatar_url: avatarUrl,
      };

      setUser(userCopy);

      setAvatarFile(null);
      setAvatarPreview(null);
    } catch (error) {
      setError("Failed");
    } finally {
      setIsLoading(false);
    }
  }

  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);

  const [isDeleteClicked, setIsDeleteClicked] = useState<boolean>(false);
  const [deletePAssword, setDeletePassword] = useState<string>("");
  const [deleteError, setDeleteError] = useState<string>("");

  async function deleteAccount(password: string) {
    setDeleteError("");
    if (!deletePAssword) {
      setDeleteError("Fill password input");
      return;
    }

    try {
      const res = await fetch(`/api/account/delete`, {
        method: "DELETE",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message);
      }

      clearUser();
      setDeletePassword("");
      navigate("/");
    } catch (error) {
      if (error instanceof Error) {
        setDeleteError(error.message);
      } else {
        setDeleteError("Something went wrong, please try again later");
      }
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
              <UserIcon
                email={userEmail}
                size={64}
                avatarUrl={avatarPreview ?? user?.avatar_url}
              />
              <button
                type="button"
                onClick={() => photoInputRef.current?.click()}
              >
                Change photo
              </button>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                hidden
                ref={photoInputRef}
                onChange={(e) => {
                  const file = e.target.files?.[0];

                  if (!file) return;

                  setAvatarFile(file);
                  setAvatarPreview(URL.createObjectURL(file));
                }}
              />
            </div>
            <div className={styles.fields}>
              <div>
                <label>
                  Display name
                  <input
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setErrors((messages) =>
                        messages.filter(
                          (message) => message !== nameFieldError,
                        ),
                      );
                    }}
                  />
                </label>
                {nameFieldError && (
                  <p className={styles.error} role="alert">
                    {nameFieldError}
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
                {emailFieldError && (
                  <p
                    className={styles.error}
                    style={{ marginTop: 5 }}
                    role="alert"
                  >
                    {emailFieldError}
                  </p>
                )}
                {(showEmailPassword || emailPasswordError) && (
                  <label
                    style={{ display: "block", marginTop: "var(--spacing-md)" }}
                  >
                    Enter your current password to confirm the email change
                    <input
                      type="password"
                      autoComplete="current-password"
                      value={emailPassword}
                      aria-invalid={Boolean(emailPasswordError)}
                      aria-describedby={
                        emailPasswordError ? "email-password-error" : undefined
                      }
                      disabled={isLoading}
                      onChange={(e) => {
                        setEmailPassword(e.target.value);
                        if (emailPasswordError) {
                          setEmailError("");
                        }
                      }}
                    />
                  </label>
                )}
                {emailPasswordError && (
                  <p
                    id="email-password-error"
                    className={styles.error}
                    style={{ marginTop: 5 }}
                    role="alert"
                  >
                    {emailPasswordError}
                  </p>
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
              <div className={styles.passwordField}>
                <label>
                  Current password
                  <input
                    type="password"
                    autoComplete="current-password"
                    className={styles.passwordChange}
                    aria-invalid={Boolean(curPassError)}
                    aria-describedby={
                      curPassError ? "current-password-error" : undefined
                    }
                    value={currentPassword}
                    onChange={(e) => {
                      setCurrentPassword(e.target.value);
                      setCurPassError("");
                    }}
                  />
                </label>
                {curPassError && (
                  <p
                    id="current-password-error"
                    className={styles.error}
                    role="alert"
                  >
                    {curPassError}
                  </p>
                )}
                {curPassError === incorrectCurrentPassword && (
                  <a
                    className={styles.forgotPassword}
                    href="#reset-password"
                    aria-haspopup="dialog"
                    onClick={(event) => {
                      event.preventDefault();
                      setIsResetModalOpen(true);
                    }}
                  >
                    Forgot your password?
                  </a>
                )}
                <label>
                  New password
                  <input
                    type="password"
                    autoComplete="new-password"
                    className={styles.passwordChange}
                    aria-invalid={Boolean(passwordError)}
                    aria-describedby={
                      passwordError ? "new-password-error" : undefined
                    }
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setPasswordError("");
                      setCurPassError("");
                    }}
                  />
                </label>
                {passwordError && (
                  <p
                    id="new-password-error"
                    className={styles.error}
                    role="alert"
                  >
                    {passwordError}
                  </p>
                )}
              </div>
            ) : (
              <span aria-hidden="true">••••••••••••</span>
            )}
            <button
              type="button"
              onClick={() => {
                setIsPasswordChanging(!isPasswordChanging);
                setPassword("");
                setPasswordError("");
                setCurPassError("");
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
            {themes.map(({ name, preview, value }) => (
              <button
                key={name}
                type="button"
                aria-pressed={value === theme}
                onClick={() => {
                  setTheme(value);
                }}
              >
                <img src={preview} alt="" />
                <span>
                  <img src={value === theme ? selectedRadio : radio} alt="" />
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
            {isDeleteClicked ? (
              <>
                <div className={styles.passwordDeleteInputBlock}>
                  <label htmlFor="confirmDeleteInput">
                    Confirm your password
                  </label>
                  <input
                    id="confirmDeleteInput"
                    type="password"
                    value={deletePAssword}
                    onChange={(e) => {
                      setDeletePassword(e.target.value);
                    }}
                  />
                </div>
                <div className={styles.deleteButtons}>
                  <span className={styles.deleteConfirmText}>
                    Are you sure you want to delete your account?
                  </span>
                  <button
                    type="button"
                    className={styles.cancelDelete}
                    onClick={() => {
                      setIsDeleteClicked(false);
                      setDeletePassword("");
                      setDeleteError("");
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className={styles.confirmDelete}
                    onClick={() => {
                      deleteAccount(deletePAssword);
                    }}
                  >
                    Delete
                  </button>
                </div>
                {deleteError && (
                  <p className={styles.deleteError} role="alert">
                    {deleteError}
                  </p>
                )}
              </>
            ) : (
              <span>Permanently delete your account and files.</span>
            )}
            {!isDeleteClicked && (
              <button type="button" onClick={() => setIsDeleteClicked(true)}>
                Delete account
              </button>
            )}
          </div>
        </section>
      </div>
      {isResetModalOpen && (
        <ResetPasswordModal
          email={userEmail}
          onClose={() => setIsResetModalOpen(false)}
        />
      )}
    </main>
  );
}

export default Settings;
