import wireframe from "../../../assets/web-design/wireframe/wireframe.png";
import finalDesign from "../../../assets/web-design/wireframe/final-design.png";
import styles from "../webDesign.module.scss";

export default function Wireframe() {
  return (
    <section className={styles.wireframe}>
      <h2>From wireframe to website.</h2>
      <p>
        Define the structure with frames and layers, then refine type, color and
        imagery in the same layout.
      </p>
      <div>
        <figure>
          <figcaption>01 / Wireframe</figcaption>
          <img src={wireframe} width="602" height="315" loading="lazy"
            alt="Grayscale structure of the Field Studio homepage" />
        </figure>
        <figure>
          <figcaption>02 / Final design</figcaption>
          <img src={finalDesign} width="602" height="315" loading="lazy"
            alt="Finished homepage with purple architectural artwork" />
        </figure>
      </div>
    </section>
  );
}
