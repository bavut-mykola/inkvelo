import system from "../../../assets/brand-identity/system/brand-system.png";
import styles from "../brandIdentity.module.scss";

export default function BrandSystem() {
  return (
    <section className={styles.system}>
      <h2>Keep your brand consistent.</h2>
      <p>
        Reuse the mark as instances and apply the same color and text settings
        across each design.
      </p>
      <img
        src={system}
        width="1289"
        height="260"
        loading="lazy"
        alt="Aster logo component, light and dark instances, shared styles and variables"
      />
    </section>
  );
}
