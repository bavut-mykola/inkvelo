import { useEffect, useRef, useState } from "react";
import { documents } from "./documents";
import styles from "./legal.module.scss";

export default function LegalPage({ documentType }: { documentType: keyof typeof documents }) {
  const { title, intro, sections } = documents[documentType];
  const article = useRef<HTMLElement>(null);
  const [active, setActive] = useState(sections[0].id);

  useEffect(() => {
    const targets = article.current!.querySelectorAll("section");
    function updateActive() {
      let current = targets[0];
      for (const target of targets) {
        if (target.getBoundingClientRect().top > 151) break;
        current = target;
      }
      setActive(current.id);
    }

    updateActive();
    window.addEventListener("scroll", updateActive);
    return () => window.removeEventListener("scroll", updateActive);
  }, [documentType]);

  return (
    <main className={styles.page}>
      <header>
        <h1>{title}</h1>
        <p>{intro}</p>
        <small>Design draft · Last updated: [Month Day, Year]</small>
      </header>
      <nav aria-label="On this page">
        <h2>On this page</h2>
        {sections.map(({ id, title }) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
            {title}
          </a>
        ))}
      </nav>
      <article ref={article}>
        {sections.map(({ id, title, paragraphs, note }) => (
          <section key={id} id={id} tabIndex={-1}>
            <h2>{title}</h2>
            {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {note && <p className={styles.note}>{note}</p>}
            {id === "contact-information" && <a href="/contact">Contact Inkvelo →</a>}
          </section>
        ))}
      </article>
    </main>
  );
}
