import process from "../../../assets/brand-identity/mark/design-process.png";
import menu from "../../../assets/brand-identity/mark/vector-path-menu.png";
import styles from "../brandIdentity.module.scss";

export default function Mark() {
  return (
    <section className={styles.mark}>
      <h2>Every identity starts with an idea.</h2>
      <p>Draw the symbol, refine the curves and save the finished mark for reuse.</p>
      <div>
        <img
          src={process}
          width="947"
          height="339"
          loading="lazy"
          alt="Aster star construction on a grid, vector editing and finished logo"
        />
        <img
          src={menu}
          width="437"
          height="488"
          loading="lazy"
          alt="Vector path editing menu"
        />
      </div>
    </section>
  );
}
