import { useGetStarted } from "../../../hooks/useGetStarted";
import night from "../../../assets/showcases/closing/night-crossing-artwork.png";
import counterform from "../../../assets/showcases/closing/counterform-artwork.png";
import ceramics from "../../../assets/showcases/closing/earth-air-artwork.png";
import moth from "../../../assets/showcases/closing/moth-bilateral-study.png";
import styles from "../showcase.module.scss";

function Closing() {
  const getStarted = useGetStarted();

  return (
    <section className={styles.closing}>
      <img src={night} alt="" className={styles.night} loading="lazy" />
      <img src={counterform} alt="" className={styles.counterform} loading="lazy" />
      <img src={ceramics} alt="" className={styles.ceramics} loading="lazy" />
      <img src={moth} alt="" className={styles.moth} loading="lazy" />
      <h2>Your work could be next.</h2>
      <p>Start with a blank canvas and see where one shape takes you.</p>
      <button type="button" className={styles.primary} onClick={getStarted}>
        Start creating
      </button>
    </section>
  );
}

export default Closing;
