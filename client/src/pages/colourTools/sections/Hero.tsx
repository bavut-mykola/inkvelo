import composition from "../../../assets/colour-tools/hero/colour-composition.png";
import GetStartedButton from "../../graphicDesign/GetStartedButton";
import styles from "../colourTools.module.scss";

export default function Hero() {
  return (
    <section className={styles.hero} style={{ backgroundImage: `url(${composition})` }}>
      <p className={styles.label}>Colour tools</p>
      <h1>Think in colour.</h1>
      <p>Build a palette, shape a gradient and carry colour across your work.</p>
      <GetStartedButton>Start creating</GetStartedButton>
    </section>
  );
}
