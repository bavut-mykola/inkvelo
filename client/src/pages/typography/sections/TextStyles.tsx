import artwork from "../../../assets/typography/styles/text-system.png";
import styles from "../typography.module.scss";

export default function TextStyles() {
  return (
    <section className={styles.textStyles}>
      <p className={styles.label}>05 / Text styles</p>
      <h2>Consistency in every word</h2>
      <p>Apply the same three Text Styles to a program cover and a listing.</p>
      <img
        src={artwork}
        width="1289"
        height="284"
        loading="lazy"
        alt="Open house program cover and event listing sharing display, body and caption styles"
      />
    </section>
  );
}
