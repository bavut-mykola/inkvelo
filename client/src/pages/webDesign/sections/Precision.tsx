import guides from "../../../assets/web-design/precision/smart-guides.png";
import settings from "../../../assets/web-design/precision/canvas-settings.png";
import styles from "../webDesign.module.scss";

export default function Precision() {
  return (
    <section className={styles.precision}>
      <h2>Every detail matters.</h2>
      <p>Check spacing, align layers and snap to the pixel grid.</p>
      <div>
        <img src={guides} width="854" height="352" loading="lazy"
          alt="Smart guides measuring a 72 px gap between two blocks" />
        <img src={settings} width="397" height="361" loading="lazy"
          alt="Canvas precision settings for the layout grid, pixel snapping and alignment" />
      </div>
    </section>
  );
}
