import artwork from "../../../assets/typography/weight/quiet-signal.png";
import styles from "../typography.module.scss";

export default function Weight() {
  return (
    <section className={styles.weight}>
      <p className={styles.label}>01 / Weight</p>
      <h2>One typeface. Many personalities.</h2>
      <p>Seven weights, from a quiet opening to a headline that holds the page.</p>
      <img
        src={artwork}
        width="1281"
        height="616"
        loading="lazy"
        alt="Quiet signal in seven weights, from 200 ExtraLight through 800 ExtraBold"
      />
    </section>
  );
}
