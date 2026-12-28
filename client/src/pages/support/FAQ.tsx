import { useLayoutEffect, useRef, useState } from "react";
import { categories } from "./questions";
import styles from "./support.module.scss";

const questions = categories.flatMap(({ items }) => items);

function Accordion({ items, openFirst = false }: { items: typeof questions; openFirst?: boolean }) {
  return (
    <>
      {items.map(({ question, answer }) => (
        <details
          key={question}
          name="faq"
          open={openFirst && question === questions[0].question}
        >
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </>
  );
}

function Topics() {
  const [active, setActive] = useState(categories[0].id);
  const list = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const sections = list.current!.querySelectorAll("section");

    function updateActive() {
      let current = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top > 151) break;
        current = section;
      }
      setActive(current.id);
    }

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, []);

  return (
    <div className={styles.topics}>
      <nav aria-label="Browse by topic">
        <h2>Browse by topic</h2>
        {categories.map(({ id, title }) => (
          <a key={id} href={`#${id}`} aria-current={id === active ? "location" : undefined}>
            {title}
          </a>
        ))}
      </nav>
      <div ref={list} className={styles.questions}>
        {categories.map(({ id, title, items }) => (
          <section key={id} id={id} tabIndex={-1}>
            <h2>{title}</h2>
            <Accordion items={items} openFirst />
          </section>
        ))}
      </div>
    </div>
  );
}

export default function FAQ() {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const search = query.trim().toLowerCase();
  const matches = questions.filter(({ question, answer }) =>
    [question, answer].some((text) => text.toLowerCase().includes(search)),
  );

  useLayoutEffect(() => {
    const hash = window.location.hash.slice(1);
    if (categories.some(({ id }) => id === hash)) {
      document.getElementById(hash)?.scrollIntoView();
    }
  }, []);

  return (
    <main className={styles.page}>
      <header>
        <h1>Frequently asked questions.</h1>
        <p>Quick answers about getting started, designing and managing your Inkvelo workspace.</p>
      </header>
      <label className={styles.search}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="10" cy="10" r="7" />
          <path d="M15 15l6 6" />
        </svg>
        <input
          ref={input}
          type="search"
          placeholder="Search questions"
          aria-label="Search questions"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      {search ? (
        <div className={styles.results}>
          <p role="status">
            {matches.length
              ? `${matches.length} matching ${matches.length === 1 ? "question" : "questions"}`
              : "No matching questions"}
          </p>
          {matches.length ? (
            <Accordion items={matches} />
          ) : (
            <>
              <p>Try a different term or send a request to Support.</p>
              <button
                type="button"
                className={styles.secondary}
                onClick={() => {
                  setQuery("");
                  input.current?.focus();
                }}
              >
                Clear search
              </button>
            </>
          )}
        </div>
      ) : (
        <Topics />
      )}
      <section className={styles.contact}>
        <div>
          <h2>Didn’t find your answer?</h2>
          <p>Tell us what you need help with and include any relevant details.</p>
        </div>
        <a className={styles.primary} href="/support">Contact Support</a>
      </section>
    </main>
  );
}
