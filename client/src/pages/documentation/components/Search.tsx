import { useEffect, useRef, useState } from "react";
import { articles } from "../articles";
import styles from "./search.module.scss";

const index = articles.map((article) => ({
  article,
  content: article.sections.map(({ title, text, bullets, steps, callout }) =>
    [title, text, ...(bullets ?? []), ...(steps ?? []), callout?.text].join(" ").toLowerCase(),
  ),
}));

export default function Search() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const term = query.trim().toLowerCase();

  const results = index.flatMap(({ article, content }) => {
    const primary = article.title.toLowerCase().includes(term);
    const section = content.findIndex((text) => text.includes(term));
    if (!primary && section === -1 &&
        ![article.category, article.summary].join(" ").toLowerCase().includes(term)) return [];

    return [{
      ...article,
      primary,
      href: !primary && section >= 0 ? article.path + "#" + article.sections[section].id : article.path,
    }];
  }).sort((a, b) => Number(b.primary) - Number(a.primary));

  function openSearch() {
    dialog.current?.showModal();
    input.current?.focus();
  }

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openSearch();
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);

  return (
    <>
      <button type="button" className={styles.trigger} onClick={openSearch} aria-haspopup="dialog">
        <span>⌕ Search documentation</span><kbd>⌘ K</kbd>
      </button>
      <dialog
        className={styles.dialog}
        ref={dialog}
        aria-label="Search documentation"
        onClose={() => { setQuery(""); setSelected(0); }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <header>
            <strong>Search documentation</strong>
            <button type="button" onClick={() => dialog.current?.close()}>Esc</button>
          </header>
          <input
            ref={input}
            type="search"
            aria-label="Search articles, topics and controls"
            placeholder="Search articles, topics and controls…"
            value={query}
            onChange={(event) => { setQuery(event.target.value); setSelected(0); }}
            onKeyDown={(event) => {
              if (!results.length) return;
              if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault();
                const delta = event.key === "ArrowDown" ? 1 : -1;
                setSelected((selected + delta + results.length) % results.length);
              }
              if (event.key === "Enter") {
                dialog.current?.close();
                window.location.assign(results[selected].href);
              }
            }}
          />
          {!term && <p>Suggested articles</p>}
          {results.map(({ title, category, href, summary }, i) => (
            <a
              key={href}
              href={href}
              className={selected === i ? styles.selected : undefined}
              onClick={() => dialog.current?.close()}
            >
              <strong>{title}</strong> · {category}
              {term && <small>{summary}</small>}
            </a>
          ))}
          {!results.length && (
            <p role="status">No articles found<br />Try a shorter term or search for a tool, such as “Layers” or “Auto Layout.”</p>
          )}
          <footer>↑ ↓ Move between results　 ↵ Open article　 Esc Close</footer>
        </div>
      </dialog>
    </>
  );
}
