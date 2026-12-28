import star from "../../../assets/brand-identity/closing/outline-star.png";
import GetStartedButton from "../../graphicDesign/GetStartedButton";
import styles from "../brandIdentity.module.scss";

export default function Closing() {
  return (
    <section className={styles.closing}>
      <div>
        <h2>Build a brand. Not just a logo.</h2>
        <p>Create an identity that feels unmistakably yours.</p>
        <GetStartedButton>Start creating</GetStartedButton>
      </div>
      <img src={star} width="145" height="145" loading="lazy" alt="" />
    </section>
  );
}
