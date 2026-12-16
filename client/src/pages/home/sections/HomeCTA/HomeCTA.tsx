import styles from "./homeCTA.module.scss";

function homeCTA() {
  return (
    <section className={styles.ctaSection}>
      <div className={styles.ctaContent}>
        <p className={styles.topText}>MAKE SOMETHING YOURS</p>
        <h2 className={styles.title}>It all starts with a blank canvas.</h2>
        <p className={styles.bottomText}>Your next idea is waiting.</p>
        <button className={styles.ctaBtn}>Start creating</button>
      </div>
    </section>
  );
}

export default homeCTA;
