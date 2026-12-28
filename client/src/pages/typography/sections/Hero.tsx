import sign from "../../../assets/typography/hero/section-sign.png";
import GetStartedButton from "../../graphicDesign/GetStartedButton";
import styles from "../typography.module.scss";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.label}>
        <span>Inkvelo / Typography</span>
        <span>Type study / 01</span>
      </div>
      <h1>Words have <span>shape.</span></h1>
      <img src={sign} alt="" width="640" height="1483" />
      <div className={styles.intro}>
        <p>Set the tone with type, from a single letter to an entire publication.</p>
        <span className={styles.label}>Form / Space / Rhythm</span>
      </div>
      <GetStartedButton>Start designing</GetStartedButton>
    </section>
  );
}
