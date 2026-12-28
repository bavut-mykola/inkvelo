import diagram from "../../../assets/web-design/components/component-and-instances.png";
import styles from "../webDesign.module.scss";

export default function Components() {
  return (
    <section className={styles.components}>
      <h2>Build once. Reuse everywhere.</h2>
      <p>
        Create a main component, then use its instances across your website designs.
      </p>
      <img
        src={diagram}
        width="1280"
        height="409"
        loading="lazy"
        alt="View projects button and its instances on a project landing page"
      />
    </section>
  );
}
