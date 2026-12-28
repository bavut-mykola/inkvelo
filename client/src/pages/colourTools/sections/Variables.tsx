import artwork from "../../../assets/colour-tools/variables/mode-comparison.png";
import styles from "../colourTools.module.scss";

export default function Variables() {
  return (
    <section className={styles.variables}>
      <h2>One variable. Endless changes.</h2>
      <p>Bind a colour to several layers, then switch the collection between Light and Dark modes.</p>
      <img
        src={artwork}
        width="1277"
        height="317"
        loading="lazy"
        alt="Studio notes in light and dark modes linked to the same accent variable"
      />
    </section>
  );
}
