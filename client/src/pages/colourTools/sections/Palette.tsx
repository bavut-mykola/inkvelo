import artwork from "../../../assets/colour-tools/palette/colour-picker-study.png";
import styles from "../colourTools.module.scss";

export default function Palette() {
  return (
    <section className={styles.palette}>
      <h2>Find your perfect palette.</h2>
      <p>Sample a colour with the Color Picker and save the fill as a reusable Color Style.</p>
      <img
        src={artwork}
        width="1296"
        height="560"
        loading="lazy"
        alt="Iris, Petal, Morning Blue, Ink, Honey and Lilac swatches beside the colour picker and style panel"
      />
    </section>
  );
}
