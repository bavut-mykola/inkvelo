import { useLayoutEffect, useState } from "react";
import type { Section } from "../articles";
import styles from "../documentation.module.scss";

export default function Contents({ sections }: { sections: Section[] }) {
  const [current, setCurrent] = useState(sections[0].id);

  useLayoutEffect(() => {
    const nodes = sections.map(({ id }) => document.getElementById(id));
    nodes.find((node) => node?.id === location.hash.slice(1))?.scrollIntoView();

    function trackSection() {
      let id = sections[0].id;
      for (const node of nodes) {
        if (node && node.getBoundingClientRect().top <= 185) id = node.id;
      }
      setCurrent(id);
    }

    trackSection();
    window.addEventListener("scroll", trackSection, { passive: true });
    return () => window.removeEventListener("scroll", trackSection);
  }, [sections]);

  return (
    <nav className={styles.contents} aria-label="On this page">
      <strong>On this page</strong>
      {sections.map(({ id, title }) => (
        <a key={id} href={`#${id}`} aria-current={current === id ? "location" : undefined}>
          {title}
        </a>
      ))}
    </nav>
  );
}
