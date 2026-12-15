import styles from "./features.module.scss";

function HomeFeatures() {
  return (
    <section className={styles.features}>
      <h2 className={styles.title}>Every detail is in your hands.</h2>

      <div className={styles.cardsBox}>
        <div className={styles.cardBox}>
          <div className={styles.figuresBox}>
            <div className={styles.rentacle}></div>
            <div className={styles.circle}></div>
          </div>
          <div className={styles.figuresTitle}>
            <h3>Shapes & vectors</h3>
            <p>Build your own compositions.</p>
          </div>
        </div>

        <div className={styles.cardBox}>
          <div className={styles.typographyBig}>
            <h1>Aa</h1>
          </div>
          <div className={styles.typographyTitle}>
            <h3>Typography</h3>
            <p>Make every word stand out.</p>
          </div>
        </div>

        <div className={styles.cardBox}>
          <div className={styles.colorBlock}></div>
          <div className={styles.colorTitle}>
            <h3>Colour & effects</h3>
            <p>Explore your visual style.</p>
          </div>
        </div>

        <div className={styles.cardBox}>
          <div className={styles.layersBox}>
            <div className={styles.layersBlock}>
              <div></div>
              <div></div>
            </div>
            <div className={styles.layersBlock}>
              <div></div>
              <div></div>
            </div>
            <div className={styles.layersBlock}>
              <div></div>
              <div></div>
            </div>
          </div>
          <div className={styles.layersTitle}>
            <h3>Layers & frames</h3>
            <p>Keep your creativity organized.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeFeatures;
