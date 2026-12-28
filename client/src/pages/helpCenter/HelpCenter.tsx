import { useLayoutEffect, useState } from "react";
import { articles, searchEntries } from "./articles";
import ArticleList from "./sections/ArticleList";
import Topics from "./sections/Topics";
import Resources from "./sections/Resources";
import styles from "./helpCenter.module.scss";

const popular = ["Auto Layout", "Export", "Shortcuts"];

export default function HelpCenter() {
  useLayoutEffect(() => {
    if (window.location.hash === "#support") {
      document.getElementById("support")?.scrollIntoView();
    }
  }, []);

  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const matches = !search ? articles : searchEntries.filter(({ title, category, description }) =>
    [title, category, description].join(" ").toLowerCase().includes(search),
  );

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <h1>How can we help?</h1>
        <p>Find answers, learn the editor and get back to creating.</p>
        <form role="search" onSubmit={(event) => {
          event.preventDefault();
          if (search) document.getElementById("articles")?.scrollIntoView();
        }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="10" cy="10" r="7" />
            <path d="M15 15l6 6" />
          </svg>
          <input
            type="search"
            aria-label="Search Help Center"
            placeholder="Search documentation, tutorials and articles…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </form>
        <div>
          Popular searches
          {popular.map((term) => (
            <button type="button" key={term} onClick={() => setQuery(term)}>{term}</button>
          ))}
        </div>
      </section>
      {!search && (
        <>
          <Topics />
          <Resources />
        </>
      )}
      <ArticleList items={matches} searching={Boolean(search)} onReset={() => setQuery("")} />
    </main>
  );
}
