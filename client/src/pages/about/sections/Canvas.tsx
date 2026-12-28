import editor from "../../../assets/about-inkvelo/workspace/editor-composition.png";
import styles from "../about.module.scss";

export default function Canvas() {
  return (
    <section className={styles.canvas}>
      <p className={styles.label}>Built around the creative process</p>
      <header>
        <h2>One canvas.<br />Room for the whole idea.</h2>
        <p>
          Draw on the canvas, use layers and frames to keep the work legible,
          then refine type, components, styles and variables as the design takes shape.
        </p>
      </header>
      <img src={editor} width="1294" height="542" loading="lazy"
        alt="Counterform poster and its layers in Inkvelo" />
      <p className={styles.caption}>
        Inkvelo editor with a design in progress and details from the component,
        typography, style and variable controls.
      </p>
    </section>
  );
}
