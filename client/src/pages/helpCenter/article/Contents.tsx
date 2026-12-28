import { useLayoutEffect, useState } from "react";
import { steps } from "./steps";
import styles from "./article.module.scss";

export default function Contents() {
  const [active, setActive] = useState(steps[0].id);

  useLayoutEffect(() => {
    const sections = steps.map(({ id }) => document.getElementById(id));
    const target = sections.find((section) => section?.id === window.location.hash.slice(1));
    target?.scrollIntoView();

    function updateSection() {
      let current = steps[0].id;
      for (const section of sections) {
        if (section && section.getBoundingClientRect().top <= 180) current = section.id;
      }
      setActive(current);
    }

    updateSection();
    window.addEventListener("scroll", updateSection, { passive: true });
    return () => window.removeEventListener("scroll", updateSection);
  }, []);

  return (
    <nav className={styles.contents} aria-label="On this page">
      <strong>On this page</strong>
      {steps.map(({ id, title }) => (
        <a key={id} href={`#${id}`} aria-current={id === active ? "location" : undefined}>
          {title}
        </a>
      ))}
    </nav>
  );
}
