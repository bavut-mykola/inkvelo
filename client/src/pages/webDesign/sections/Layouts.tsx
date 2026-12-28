import comparison from "../../../assets/web-design/layouts/layout-comparison.png";
import styles from "../webDesign.module.scss";

export default function Layouts() {
  return (
    <section className={styles.layouts}>
      <h2>Layouts that adapt.</h2>
      <p>
        Resize the frame. Adjust padding, spacing and alignment. Use constraints
        to anchor layers.
      </p>
      <img
        src={comparison}
        width="1248"
        height="423"
        loading="lazy"
        alt="Two columns at 560 px stack at 260 px using constraints and independent padding"
      />
    </section>
  );
}
