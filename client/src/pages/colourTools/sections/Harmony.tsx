import complementary from "../../../assets/colour-tools/harmony/complementary.png";
import analogous from "../../../assets/colour-tools/harmony/analogous.png";
import monochromatic from "../../../assets/colour-tools/harmony/monochromatic.png";
import styles from "../colourTools.module.scss";

export default function Harmony() {
  return (
    <section className={styles.harmony}>
      <h2>Make colours work together.</h2>
      <p>Explore complementary, analogous and monochromatic combinations in your own artwork.</p>
      <div>
        <figure>
          <img src={complementary} width="520" height="295" loading="lazy"
            alt="Orange and deep teal poster reading Opposite attracts" />
          <figcaption>Complementary</figcaption>
        </figure>
        <figure>
          <img src={analogous} width="415" height="205" loading="lazy"
            alt="Pink and violet lines on a purple background" />
          <figcaption>Analogous</figcaption>
        </figure>
        <figure>
          <img src={monochromatic} width="310" height="230" loading="lazy"
            alt="Nested rectangles in shades of blue" />
          <figcaption>Monochromatic</figcaption>
        </figure>
      </div>
    </section>
  );
}
