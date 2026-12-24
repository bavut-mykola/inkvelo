import styles from "./heroHome.module.scss";

import { animateButton } from "../../../../utils/buttonAnimation";
import { useGetStarted } from "../../../../hooks/useGetStarted";

function HeroHome() {
  const getStarted = useGetStarted();
  return (
    <section className={styles.heroSection}>
      <div className={styles.heroTitleBox}>
        <h1>Give your ideas a shape.</h1>
        <p>
          Design, experiment and create in a workspace built for your
          imagination.
        </p>
      </div>

      <div className={styles.heroButtonBox}>
        <button
          onClick={(e) => {
            animateButton(e, styles.active);
            getStarted();
          }}
        >
          start creating
        </button>
      </div>

      <div className={styles.cardsMainBox}>
        <div className={styles.cardBox}>
          <h3>Typography</h3>
          <h1>Aa</h1>
        </div>

        <div className={styles.cardBox}>
          <h3>Your canvas</h3>

          <div className={styles.selectionBox}>
            <span className={`${styles.handle} ${styles.topLeft}`}></span>
            <span className={`${styles.handle} ${styles.topRight}`}></span>
            <span className={`${styles.handle} ${styles.bottomLeft}`}></span>
            <span className={`${styles.handle} ${styles.bottomRight}`}></span>

            <div className={styles.rectangle}></div>
            <div className={styles.circle}></div>
          </div>
        </div>

        <div className={styles.cardBox}>
          <h3>Colours</h3>

          <div className={styles.colorsBlocks}>
            <div className={styles.colorBlock}></div>
            <div className={styles.colorBlock}></div>
            <div className={styles.colorBlock}></div>
            <div className={styles.colorBlock}></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroHome;
