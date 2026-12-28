import graph from "../../../assets/web-design/closing/grid-graph.png";
import GetStartedButton from "../../graphicDesign/GetStartedButton";
import styles from "../webDesign.module.scss";

export default function Closing() {
  return (
    <section className={styles.closing}>
      <h2>Great websites start<br />with a blank canvas.</h2>
      <p>Design your next digital experience with Inkvelo.</p>
      <GetStartedButton>Start designing</GetStartedButton>
      <img src={graph} width="499" height="287" loading="lazy" alt="" />
    </section>
  );
}
