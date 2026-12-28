import process from "../../../assets/graphic-design/process/process-strip.png";
import styles from "../graphicDesign.module.scss";

function DesignProcess() {
  return (
    <section className={styles.process}>
      <h2>From simple shapes<br />to complex designs.</h2>
      <img src={process} width="2560" height="730" loading="lazy"
        alt="Draw: Start with shapes and paths. Compose: Arrange layers and refine fills. Finish: Set type and export." />
    </section>
  );
}

export default DesignProcess;
