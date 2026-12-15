import webDesign from "./assets/web-design_figma.jpg";
import graphicDesign from "./assets/graphic_figma.jpg";
import brandIdentity from "./assets/brand_figma.jpg";
import illustration from "./assets/illustration_figma.jpg";

import styles from "./showcasesHome.module.scss";

function ShowcaseHome() {
  const showcases = [
    { id: 1, text: "Web design", image: webDesign },
    { id: 2, text: "Graphic design", image: graphicDesign },
    { id: 3, text: "Brand identity", image: brandIdentity },
    { id: 4, text: "Illustrations", image: illustration },
  ];

  return (
    <section className={styles.showcase}>
      <div className={styles.showcaseTitleBox}>
        <h2>Create what you imagine.</h2>
        <p>From a simple idea to something extraordinary</p>
      </div>

      <div className={styles.showcasesBox}>
        {showcases.map((s) => (
          <div className={styles.showcaseBox} key={s.id}>
            <div className={styles.imageBox}>
              <img src={s.image} alt={s.text} />
            </div>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ShowcaseHome;
