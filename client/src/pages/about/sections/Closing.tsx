import colour from "../../../assets/about-inkvelo/closing/colour-study.png";
import GetStartedButton from "../../graphicDesign/GetStartedButton";
import styles from "../about.module.scss";

export default function Closing() {
  return (
    <section className={styles.closing} style={{ backgroundImage: `url(${colour})` }}>
      <div>
        <span>inkvelo.</span>
        <h2>The future is<br />yours to create.</h2>
        <p>Give your ideas a place to become something real.</p>
        <GetStartedButton>Start creating</GetStartedButton>
      </div>
    </section>
  );
}
