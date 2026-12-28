import glass from "../../../assets/about-inkvelo/hero/glass-study.png";
import styles from "../about.module.scss";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div style={{ backgroundImage: `url(${glass})` }}>
        <p className={styles.label}>About Inkvelo</p>
        <h1>Creativity without<br />boundaries.</h1>
        <p>
          Inkvelo is a creative workspace for drawing, arranging and refining
          visual ideas. It gives a first mark room to become a finished design.
        </p>
      </div>
      <p className={styles.caption}>An exploration in shape, colour and glass.</p>
    </section>
  );
}
