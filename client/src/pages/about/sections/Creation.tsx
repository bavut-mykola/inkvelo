import study from "../../../assets/about-inkvelo/process/open-form-study.png";
import styles from "../about.module.scss";

export default function Creation() {
  return (
    <section className={styles.creation}>
      <header>
        <h2>From imagination<br />to creation.</h2>
        <p>The first draft asks a question. Each edit makes the answer a little clearer.</p>
      </header>
      <img src={study} width="1294" height="540" loading="lazy"
        alt="Open form, from a pencil sketch through vector construction to a finished poster" />
      <p>A loose gesture becomes a composition as the layers, type and colour begin to work together.</p>
    </section>
  );
}
