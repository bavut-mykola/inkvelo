import pilcrow from "../../../assets/typography/closing/pilcrow.png";
import GetStartedButton from "../../graphicDesign/GetStartedButton";
import styles from "../typography.module.scss";

export default function Closing() {
  return (
    <section className={styles.closing}>
      <h2>Make a statement.</h2>
      <p>Give your ideas a voice through typography.</p>
      <GetStartedButton>Start designing</GetStartedButton>
      <img src={pilcrow} alt="" width="178" height="314" loading="lazy" />
    </section>
  );
}
