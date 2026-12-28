import sleeve from "../../../assets/showcases/featured/overtone-sleeve-vinyl-and-admission-ticket.png";
import proofs from "../../../assets/showcases/featured/print-proofs-type-and-colour.png";
import styles from "../showcase.module.scss";

function FeaturedWork() {
  return (
    <section id="featured" className={styles.featured}>
      <h2>Featured work</h2>
      <div className={styles.spread}>
        <a href="/showcase/overtone">
          <img src={sleeve} width="822" height="548" alt="Overtone record sleeve, vinyl and admission ticket" />
        </a>
        <div>
          <h3>Overtone</h3>
          <p className={styles.category}>Brand identity</p>
          <p>
            What would a record sound like on paper? For this listening series,
            the groove of a vinyl record becomes a pattern that ripples across
            sleeves, posters and tickets.
          </p>
          <a className={styles.primary} href="/showcase/overtone">View project</a>
        </div>
      </div>
      <img src={proofs} width="1320" height="237" loading="lazy"
        alt="Overtone wordmark in Manrope ExtraBold, colour swatches, groove pattern and orange ticket" />
    </section>
  );
}

export default FeaturedWork;
