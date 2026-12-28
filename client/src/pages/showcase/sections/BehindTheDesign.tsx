import canvas from "../../../assets/showcases/process/overtone-working-canvas.png";
import styles from "../showcase.module.scss";

function BehindTheDesign() {
  return (
    <section className={styles.process}>
      <div className={styles.intro}>
        <h2>Behind the design</h2>
        <p>
          A circle becomes an ellipse. Shift the centre of each smaller ring a
          little farther right and the whole sleeve starts to hum.
        </p>
      </div>
      <figure>
        <img className={styles.canvas} src={canvas} width="1429" height="589" loading="lazy"
          alt="Inkvelo editor showing ten offset ellipses beside the Overtone sleeve and ticket" />
        <figcaption>
          <span>The first ten curves</span>
          <span>The finished sleeve and ticket</span>
        </figcaption>
      </figure>
    </section>
  );
}

export default BehindTheDesign;
