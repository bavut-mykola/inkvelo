import preview from "../../../assets/web-design/hero/responsive-preview.png";
import GetStartedButton from "../../graphicDesign/GetStartedButton";
import styles from "../webDesign.module.scss";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <p className={styles.label}>Web design</p>
      <h1>Design beyond the screen.</h1>
      <p>Plan the layout, refine the details and reuse what works.</p>
      <GetStartedButton>Get Started</GetStartedButton>
      <img
        src={preview}
        width="1281"
        height="459"
        alt="Field Studio homepage on mobile, desktop and tablet"
      />
    </section>
  );
}
