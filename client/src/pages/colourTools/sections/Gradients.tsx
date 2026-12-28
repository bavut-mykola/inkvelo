import artwork from "../../../assets/colour-tools/gradients/gradient-study.png";
import styles from "../colourTools.module.scss";

export default function Gradients() {
  return (
    <section className={styles.gradients}>
      <h2>Beyond solid colours.</h2>
      <p>Set the direction, move stops and shape the way colours blend on the canvas.</p>
      <img
        src={artwork}
        width="1220"
        height="523"
        loading="lazy"
        alt="Linear, radial and angular gradients with direction, radius and rotation controls"
      />
    </section>
  );
}
