import bird from "../../../assets/illustration/shapes/bird-study.png";
import styles from "../illustration.module.scss";

export default function Shapes() {
  return (
    <section className={styles.shapes}>
      <h2>Shape your imagination.</h2>
      <p>Combine simple shapes with Union and cut details out with Subtract.</p>
      <img
        src={bird}
        width="1440"
        height="380"
        loading="lazy"
        alt="Blue bird assembled from simple shapes using Union and Subtract"
      />
    </section>
  );
}
