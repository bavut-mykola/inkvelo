import artwork from "../../../assets/typography/spacing/baseline-grid.png";
import styles from "../typography.module.scss";

export default function Spacing() {
  return (
    <section className={styles.spacing}>
      <p className={styles.label}>02 / Spacing</p>
      <h2>The space between</h2>
      <p>Adjust letter spacing, line height, paragraph spacing and alignment as you compose.</p>
      <img
        src={artwork}
        width="823"
        height="426"
        loading="lazy"
        alt="Type set on a baseline grid with 128 px line height, 6 px tracking and 24 px paragraph spacing"
      />
    </section>
  );
}
