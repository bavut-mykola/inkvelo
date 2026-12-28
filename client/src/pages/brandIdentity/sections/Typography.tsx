import specimen from "../../../assets/brand-identity/typography/type-specimen.png";
import styles from "../brandIdentity.module.scss";

export default function Typography() {
  return (
    <section className={styles.typography}>
      <h2>Type with personality.</h2>
      <p>Set type for its role. Reuse display, heading and body settings as Text Styles.</p>
      <img
        src={specimen}
        width="1281"
        height="374"
        loading="lazy"
        alt="Manrope type specimen with ExtraBold display and Regular body styles"
      />
    </section>
  );
}
