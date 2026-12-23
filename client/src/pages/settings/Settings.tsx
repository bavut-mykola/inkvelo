import Sidebar from "../../components/sidebar/Sidebar";
import lightTheme from "../../assets/icons/theme-light.svg";
import darkTheme from "../../assets/icons/theme-dark.svg";
import systemTheme from "../../assets/icons/theme-system.svg";
import radio from "../../assets/icons/radio.svg";
import selectedRadio from "../../assets/icons/radio-selected.svg";
import styles from "./settings.module.scss";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../stores/auth.store";
import { nameSchema } from "./settingsSchema";

import UserIcon from "../../components/userIcon/UserIcon";

const themes = [
  { name: "Light", preview: lightTheme },
  { name: "Dark", preview: darkTheme },
  { name: "System", preview: systemTheme },
];

function Settings() {
  const [error, setError] = useState<string>("");

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const navigate = useNavigate();

  const clearUser = useAuthStore((state) => state.clearUser);
  const setUser = useAuthStore((state) => state.setUser);

  const userName = useAuthStore((state) => state.user?.name ?? "");
  const userEmail = useAuthStore((state) => state.user?.email ?? "");
  const user = useAuthStore((state) => state.user);

  const [name, setName] = useState<string>(userName);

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

    try {
      setIsLoading(true);

      const normalizedName = name.trim() === "" ? null : name.trim();

      const nameResult = nameSchema.safeParse({ name: normalizedName });

      if (!nameResult.success) {
        throw new Error("invalid name");
      }

      const req = await fetch(`/api/account/account-name`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nameResult.data),
      });

      if (!req.ok) {
        throw new Error("Failed to change name");
      }

      if (user === null) return;

      const userCopy = { ...user, name: nameResult.data.name };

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
          >
            Save changes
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
              <label>
                Display name
                <input
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                  }}
                />
              </label>
              <label>
                Email address
                <input value={userEmail} />
              </label>
            </div>
          </div>
        </section>

        <section className={styles.password}>
          <div>
            <h2>Password</h2>
            <p>Manage your sign-in password.</p>
          </div>
          <div className={styles.actions}>
            <span aria-hidden="true">••••••••••••</span>
            <button type="button">Change password</button>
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
            {error && (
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
