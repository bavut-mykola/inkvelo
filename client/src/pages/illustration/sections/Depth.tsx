import landscape from "../../../assets/illustration/depth/landscape-editor.png";
import styles from "../illustration.module.scss";

export default function Depth() {
  return (
    <section className={styles.depth}>
      <h2>Give your artwork depth.</h2>
      <p>Blend gradient stops and adjust fill or opacity to separate foreground from sky.</p>
      <img
        src={landscape}
        width="1440"
        height="638"
        loading="lazy"
        alt="Sunset over mountain ridges and water with Inkvelo gradient, fill and opacity controls"
      />
    </section>
  );
}
