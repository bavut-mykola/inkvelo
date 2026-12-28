import experiment from "../../../assets/typography/rotation/break-the-rules.png";
import styles from "../typography.module.scss";

export default function Rotation() {
  return (
    <section className={styles.rotation} aria-label="04 / Rotation and layer order">
      <img
        src={experiment}
        width="1440"
        height="601"
        loading="lazy"
        alt="Break the rules! Rotate a line. Layer a word. Let the reading order follow the composition."
      />
    </section>
  );
}
