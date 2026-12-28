import waves from "../../../assets/illustration/closing/waves.png";
import GetStartedButton from "../../graphicDesign/GetStartedButton";
import styles from "../illustration.module.scss";

export default function Closing() {
  return (
    <section className={styles.closing} style={{ backgroundImage: `url(${waves})` }}>
      <h2>Let your imagination<br />take shape.</h2>
      <GetStartedButton>Start drawing</GetStartedButton>
    </section>
  );
}
