import artwork from "../../../assets/typography/hierarchy/field-notes.png";
import styles from "../typography.module.scss";

export default function Hierarchy() {
  return (
    <section className={styles.hierarchy}>
      <p className={styles.label}>03 / Hierarchy</p>
      <h2>Give words a hierarchy</h2>
      <p>Use Text Styles to give every level a clear role, from the opening line to the smallest caption.</p>
      <img
        src={artwork}
        width="1296"
        height="619"
        loading="lazy"
        alt="Field Notes spread with a large opening title, article heading, two text columns and captions"
      />
    </section>
  );
}
