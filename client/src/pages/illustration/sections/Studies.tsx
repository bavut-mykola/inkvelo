import fern from "../../../assets/illustration/studies/fern.png";
import abstract from "../../../assets/illustration/studies/abstract.png";
import cat from "../../../assets/illustration/studies/cat.png";
import swimmer from "../../../assets/illustration/studies/line-art.png";
import styles from "../illustration.module.scss";

export default function Studies() {
  return (
    <section className={styles.studies}>
      <h2>A canvas for every style.</h2>
      <p>Four studies, each with its own line, texture and rhythm.</p>
      <div>
        <figure className={styles.fern}>
          <img src={fern} width="560" height="734" loading="lazy" alt="Layered lilac and blue leaves" />
          <figcaption>01 / Botanical · Silver fern</figcaption>
        </figure>
        <figure className={styles.abstract}>
          <img src={abstract} width="810" height="504" loading="lazy" alt="Purple arcs and a yellow disc" />
          <figcaption>02 / Abstract · Resonance</figcaption>
        </figure>
        <figure className={styles.cat}>
          <img src={cat} width="558" height="375" loading="lazy" alt="Pink cat with a curling purple tail" />
          <figcaption>03 / Character · Night cat</figcaption>
        </figure>
        <figure className={styles.swimmer}>
          <img src={swimmer} width="885" height="383" loading="lazy" alt="A swimming fish drawn in fine lines" />
          <figcaption>04 / Line art · Tide swimmer</figcaption>
        </figure>
      </div>
    </section>
  );
}
