import artwork from "../../../assets/colour-tools/moods/after-the-rain.png";
import styles from "../colourTools.module.scss";

export default function Moods() {
  return (
    <section className={styles.moods}>
      <h2>Colour changes everything.</h2>
      <p>The same artwork takes on a different mood with each palette.</p>
      <img
        src={artwork}
        width="1278"
        height="516"
        loading="lazy"
        alt="After the Rain in warm, cool, pastel and high contrast palettes"
      />
    </section>
  );
}
