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

const themes = [
  { name: "Light", preview: lightTheme },
  { name: "Dark", preview: darkTheme },
  { name: "System", preview: systemTheme },
];

function Settings() {
  const [error, setError] = useState<string>("");

  const clearUser = useAuthStore((state) => state.clearUser);

  const navigate = useNavigate();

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
  return (
    <main className={styles.settings}>
      <Sidebar />

      <div className={styles.content}>
        <header className={styles.header}>
          <div>
            <h1>Settings</h1>
            <p>Manage your account and workspace preferences.</p>
          </div>
          <button type="button" className={styles.save}>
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
              <span className={styles.avatar}>M</span>
              <button type="button">Change photo</button>
            </div>
            <div className={styles.fields}>
              <label>
                Display name
                <input readOnly value="Maya Chen" />
              </label>
              <label>
                Email address
                <input readOnly value="maya@example.com" />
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
