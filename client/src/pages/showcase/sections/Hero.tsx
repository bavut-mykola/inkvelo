import petal from "../../../assets/showcases/hero/petal-season-artwork.png";
import casa from "../../../assets/showcases/hero/casa-sol-artwork.png";
import lido from "../../../assets/showcases/hero/lido-artwork.png";
import grove from "../../../assets/showcases/hero/orange-grove-artwork.png";
import motion from "../../../assets/showcases/hero/in-motion-artwork.png";
import offbeat from "../../../assets/showcases/hero/offbeat-artwork.png";
import ticket from "../../../assets/showcases/hero/overtone-entry-ticket.png";
import sleeve from "../../../assets/showcases/hero/overtone-record-sleeve.png";
import styles from "../showcase.module.scss";
import { animateButton } from "../../../utils/buttonAnimation";

function Hero() {
  return (
    <section className={styles.hero}>
      <img className={styles.petal} src={petal} alt="" />
      <img className={styles.casa} src={casa} alt="" />
      <img className={styles.lido} src={lido} alt="" />
      <img className={styles.grove} src={grove} alt="" />
      <img className={styles.motion} src={motion} alt="" />
      <img className={styles.offbeat} src={offbeat} alt="" />
      <img className={styles.ticket} src={ticket} alt="" />
      <img className={styles.sleeve} src={sleeve} alt="" />

      <h1>
        Made with
        <br />
        imagination.
      </h1>
      <p>
        Explore a collection of Inkvelo concepts, from
        <br />
        record sleeves to illustrated worlds.
      </p>
      <a
        href="#gallery"
        className={styles.primary}
        onClick={(e) => animateButton(e, styles.active)}
      >
        Explore showcase
      </a>
    </section>
  );
}

export default Hero;
