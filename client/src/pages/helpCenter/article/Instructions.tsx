import { steps } from "./steps";
import styles from "./article.module.scss";

export default function Instructions() {
  return steps.map(({ id, title, body }, index) => (
    <section key={id} id={id} className={styles.step}>
      <span>{String(index + 1).padStart(2, "0")}</span>
      <h2>{title}</h2>
      {body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {id === "editor" && (
        <div className={styles.diagram}>
          <div><strong>Canvas</strong>Edit your design</div>
          <div><strong>Layers</strong>Review stacking order</div>
          <div><strong>Inspector</strong>Adjust selected objects</div>
        </div>
      )}
      {id === "frame" && (
        <div className={styles.frame}>
          <div><strong>Frame size</strong>Square graphic</div>
          <strong>W 1080 px</strong>
          <strong>H 1080 px</strong>
        </div>
      )}
      {id === "shapes" && (
        <aside>Tip · Zoom out to check the headline and margins together.</aside>
      )}
    </section>
  ));
}
