import { firstDesign } from "../articles";
import styles from "../helpCenter.module.scss";

const topics = [
  ["Getting started", "Create a file and make your first design.", firstDesign],
  ["Editor & tools", "Work with layers, shapes, text and colour.", firstDesign + "#editor"],
  ["Files & workspace", "Organize files and find recent work.", "/workspace"],
  ["Components & styles", "Reuse elements, styles and variables.", "/explore/brand-identity"],
  ["Account & settings", "Manage your profile and preferences.", "/settings"],
  ["Plans & billing", "Compare plans and manage your subscription.", "#support"],
];

export default function Topics() {
  return (
    <section className={styles.topics}>
      <h2>Explore help topics</h2>
      {topics.map(([title, description, href], index) => (
        <a key={title} href={href}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <strong>{title}</strong>
          <span>{description}</span>
          <span aria-hidden="true">↗</span>
        </a>
      ))}
    </section>
  );
}
