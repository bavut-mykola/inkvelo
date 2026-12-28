import paths from "../../../assets/illustration/curves/path-comparison.png";
import styles from "../illustration.module.scss";

export default function Curves() {
  return (
    <section className={styles.curves}>
      <h2>Every curve begins with a point.</h2>
      <p>Draw a path with the Pen Tool. Refine its curves with anchor points and Bézier handles.</p>
      <img
        src={paths}
        width="1280"
        height="477"
        loading="lazy"
        alt="A filled wave beside its editable vector path with anchor points and Bézier handles"
      />
    </section>
  );
}
