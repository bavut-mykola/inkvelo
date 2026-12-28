import posters from "../../../assets/graphic-design/hero/poster-stack.png";
import GetStartedButton from "../GetStartedButton";
import styles from "../graphicDesign.module.scss";

function Hero() {
  return (
    <section className={styles.hero}>
      <div>
        <p className={styles.label}>Graphic design</p>
        <h1>Turn ideas<br />into visuals.</h1>
        <p>
          Draw, layer and shape graphic work in Inkvelo.<br />
          Start with a path, a letter or a single color.
        </p>
        <GetStartedButton>Get Started</GetStartedButton>
      </div>
      <img
        src={posters}
        width="1282"
        height="1190"
        alt="Form in Motion poster layered over the purple Parallel Forms poster"
        fetchPriority="high"
      />
    </section>
  );
}

export default Hero;
