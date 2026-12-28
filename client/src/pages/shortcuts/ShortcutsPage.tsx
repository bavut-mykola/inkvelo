import { useEffect, useRef, useState } from "react";
import { categories, platforms, windowsKeys } from "./shortcuts";
import styles from "./shortcuts.module.scss";

function sectionId(title: string) {
  return title.toLowerCase().replaceAll(" ", "-");
}

function normalize(text: string) {
  return text.toLowerCase().replace(/\s*\+\s*/g, "+").trim();
}

export default function ShortcutsPage() {
  const [query, setQuery] = useState("");
  const [windows, setWindows] = useState(false);
  const [active, setActive] = useState("tools");
  const results = useRef<HTMLDivElement>(null);
  const search = normalize(query);
  const groups = categories.map(({ title, rows }) => ({
    title,
    rows: rows.map(([action, keys]) => ({ action, keys: windows ? windowsKeys(keys) : keys }))
      .filter(({ action, keys }) =>
        [title, action, keys].some((text) => normalize(text).includes(search)),
      ),
  })).filter(({ rows }) => rows.length);
  const titles = groups.map(({ title }) => title);
  if (normalize("Platform Support").includes(search)) titles.push("Platform Support");

  useEffect(() => {
    const sections = results.current!.querySelectorAll("section");
    function updateSection() {
      let current = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top > 155) break;
        current = section;
      }
      setActive(current?.id ?? "");
    }
    updateSection();
    window.addEventListener("scroll", updateSection);
    return () => window.removeEventListener("scroll", updateSection);
  }, [search, windows]);

  return (
    <main className={styles.page}>
      <h1>Keyboard Shortcuts</h1>
      <div className={styles.controls}>
        <label className={styles.search}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <circle cx="10" cy="10" r="7" />
            <path d="M15 15l6 6" />
          </svg>
          <input type="search" aria-label="Search shortcuts" placeholder="Search shortcuts"
            value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
        <div className={styles.toggle} role="group" aria-label="Operating system">
          <button type="button" aria-pressed={!windows} onClick={() => setWindows(false)}>macOS</button>
          <button type="button" aria-pressed={windows} onClick={() => setWindows(true)}>Windows</button>
        </div>
      </div>

      {titles.length > 0 && (
        <nav className={styles.categories} aria-label="Categories">
          <h2>Categories</h2>
          {titles.map((title) => (
            <a key={title} href={`#${sectionId(title)}`}
              aria-current={active === sectionId(title) ? "location" : undefined}>
              {title}
            </a>
          ))}
        </nav>
      )}

      <div ref={results} className={styles.results}>
        {!titles.length && <p role="status">No shortcuts found. Try another action or key.</p>}
        {groups.map(({ title, rows }) => (
          <section key={title} id={sectionId(title)} tabIndex={-1}>
            <h2>{title}</h2>
            <dl>
              {rows.map(({ action, keys }) => (
                <div className={styles.row} key={action}>
                  <dt>{action}</dt>
                  <dd>
                    {keys.split(/ (\+|\/) /).map((part, index) =>
                      index % 2 ? <span key={part + index}>{part}</span> : <kbd key={part}>{part}</kbd>,
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
        {titles.includes("Platform Support") && (
          <section id="platform-support" className={styles.support} tabIndex={-1}>
            <h2>Platform Support</h2>
            {Object.entries(platforms).map(([name, lines]) => (
              <div key={name}>
                <h3>{name}</h3>
                {lines.map((line) => <p key={line}>{line}</p>)}
              </div>
            ))}
          </section>
        )}
      </div>
    </main>
  );
}
