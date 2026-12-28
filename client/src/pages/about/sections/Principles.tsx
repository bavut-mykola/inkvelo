import styles from "../about.module.scss";

const principles = [
  {
    title: "Creative freedom",
    body: "Follow the unexpected idea. A good workspace makes it easy to try a colour, shift the hierarchy, or start a new composition while the thought is still fresh.",
  },
  {
    title: "Simplicity with depth",
    body: "Keep everyday actions easy to reach. When a layer needs careful adjustment, make the deeper controls clear enough to use with confidence.",
  },
  {
    title: "Precision",
    body: "Freedom grows when the details are dependable. Clear alignment, readable properties and a predictable layer structure make deliberate work possible.",
  },
  {
    title: "Continuous growth",
    body: "The way people make things changes as they practise. The editor should grow through the same habit of looking closely, making a change and seeing what improves.",
  },
];

export default function Principles() {
  return (
    <section className={styles.principles}>
      <h2 className={styles.label}>What we believe in</h2>
      {principles.map(({ title, body }) => (
        <div key={title}>
          <h3>{title}</h3>
          <p>{body}</p>
        </div>
      ))}
    </section>
  );
}
