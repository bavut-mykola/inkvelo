import parallel from "../../../assets/graphic-design/gallery/parallel-forms-poster.png";
import openSpace from "../../../assets/graphic-design/gallery/open-space-cover.png";
import shift from "../../../assets/graphic-design/gallery/shift-04-social-graphic.png";
import form from "../../../assets/graphic-design/gallery/form-in-motion-print.png";
import shared from "../graphicDesign.module.scss";
import styles from "./studies.module.scss";

function Studies() {
  return (
    <section className={shared.studies}>
      <h2>Create without boundaries.</h2>
      <p>Four studies in scale, contrast and composition.</p>

      <div className={styles.gallery}>
        <figure className={styles.poster}>
          <img src={parallel} width="1030" height="1143" alt="Parallel Forms poster with fine purple curves" loading="lazy" />
          <figcaption>01 / Poster</figcaption>
        </figure>
        <figure className={styles.editorial}>
          <img src={openSpace} width="1334" height="796" alt="Open Space editorial cover with angular purple shapes" loading="lazy" />
          <figcaption>02 / Editorial</figcaption>
        </figure>
        <figure className={styles.social}>
          <img src={shift} width="820" height="575" alt="Shift / 04 social graphic with a grid of triangles" loading="lazy" />
          <figcaption>03 / Social graphic</figcaption>
        </figure>
        <figure className={styles.print}>
          <img src={form} width="406" height="483" alt="Form in Motion abstract print with a wave and circle" loading="lazy" />
          <figcaption>04 / Abstract print</figcaption>
        </figure>
      </div>
    </section>
  );
}

export default Studies;
