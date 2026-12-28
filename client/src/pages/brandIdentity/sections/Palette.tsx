import palette from "../../../assets/brand-identity/colour/palette.png";
import styles from "../brandIdentity.module.scss";

export default function Palette() {
  return (
    <section className={styles.palette}>
      <h2>A language of colour.</h2>
      <p>
        Use a quiet base and a single accent. Save repeatable fills as Color
        Styles and bind them to Variables.
      </p>
      <img
        src={palette}
        width="1281"
        height="365"
        loading="lazy"
        alt="Aster palette with Ink #26222D, Paper #FCFCFC, Lavender #EEE8F9 and Violet #7954E8"
      />
    </section>
  );
}
