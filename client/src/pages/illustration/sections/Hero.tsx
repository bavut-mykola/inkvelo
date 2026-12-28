import ocean from "../../../assets/illustration/hero/ocean.png";
import GetStartedButton from "../../graphicDesign/GetStartedButton";
import styles from "../illustration.module.scss";

export default function Hero() {
  return (
    <section className={styles.hero} style={{ backgroundImage: `url(${ocean})` }}>
      <p className={styles.label}>Illustration</p>
      <h1>Draw outside the lines.</h1>
      <p>Draw paths, build forms and give your illustrations a little more life.</p>
      <GetStartedButton>Start drawing</GetStartedButton>
    </section>
  );
}
