import lettering from "../../../assets/graphic-design/typography/letter-and-shapes.png";
import styles from "../graphicDesign.module.scss";

function Typography() {
  return (
    <section className={styles.typography}>
      <div>
        <h2>Typography<br />meets colour.</h2>
        <p>Shape letters, build palettes and blend colors with editable gradients.</p>
      </div>
      <img src={lettering} width="834" height="626" loading="lazy"
        alt="Dark Aa lettering layered over a lavender circle and triangle" />
    </section>
  );
}

export default Typography;
