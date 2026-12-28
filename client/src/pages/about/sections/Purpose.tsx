import layers from "../../../assets/about-inkvelo/purpose/development-study.png";
import styles from "../about.module.scss";

export default function Purpose() {
  return (
    <section className={styles.purpose}>
      <div>
        <h2>A project built<br />with purpose.</h2>
        <p>
          Inkvelo began as an independent project with a straightforward
          ambition: build a graphic design editor that feels good to think in.
          That meant starting with the ordinary movements of design, from
          placing the first shape to finding the right layer in a busy file.
        </p>
        <p>
          Those details shape the project. What happens when you select an
          object, edit a curve, or change a style should make sense from what
          you can see. Building the editor is a gradual practice of refining
          those interactions until they feel dependable.
        </p>
      </div>
      <figure>
        <img src={layers} width="552" height="395" loading="lazy"
          alt="Three separated layers with frame settings" />
        <figcaption className={styles.caption}>Layer geometry and the original frame controls.</figcaption>
      </figure>
    </section>
  );
}
