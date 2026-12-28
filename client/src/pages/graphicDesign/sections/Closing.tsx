import wave from "../../../assets/graphic-design/closing/abstract-wave.png";
import GetStartedButton from "../GetStartedButton";
import styles from "../graphicDesign.module.scss";

function Closing() {
  return (
    <section className={styles.closing}>
      <h2>Make something worth looking at.</h2>
      <p>Your next great idea starts with a blank canvas.</p>
      <GetStartedButton>Get started for free</GetStartedButton>
      <img src={wave} width="360" height="140" alt="" loading="lazy" />
    </section>
  );
}

export default Closing;
