import identity from "../../../assets/brand-identity/hero/aster-identity.png";
import GetStartedButton from "../../graphicDesign/GetStartedButton";
import styles from "../brandIdentity.module.scss";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <p>Brand Identity</p>
      <h1>Give your brand a voice.</h1>
      <p>Build a visual identity from the first vector path to a reusable system.</p>
      <GetStartedButton>Get Started</GetStartedButton>
      <img
        src={identity}
        width="1280"
        height="421"
        alt="Aster journal covers, wordmark and reusable star symbol"
      />
    </section>
  );
}
