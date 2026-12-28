import band from "../../../assets/colour-tools/closing/colour-band.png";
import GetStartedButton from "../../graphicDesign/GetStartedButton";
import styles from "../colourTools.module.scss";

export default function Closing() {
  return (
    <section className={styles.closing} style={{ backgroundImage: `url(${band})` }}>
      <h2>Life is better in colour.</h2>
      <GetStartedButton>Start creating</GetStartedButton>
    </section>
  );
}
