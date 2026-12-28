import collection from "../../../assets/brand-identity/applications/print-collection.png";
import styles from "../brandIdentity.module.scss";

export default function Applications() {
  return (
    <section className={styles.applications}>
      <h2>One identity. Endless possibilities.</h2>
      <p>See how the same mark, palette and type work across print and digital.</p>
      <img
        src={collection}
        width="1280"
        height="474"
        loading="lazy"
        alt="Aster journal cover, campaign post and stationery"
      />
    </section>
  );
}
