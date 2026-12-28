import glass from "../../../assets/about-inkvelo/future/glass-study.png";
import styles from "../about.module.scss";

export default function LookingAhead() {
  return (
    <section className={styles.future} style={{ backgroundImage: `url(${glass})` }}>
      <div>
        <h2>Looking ahead.</h2>
        <p>
          The work ahead is to make the editor more expressive and more familiar
          at the same time. More room to explore should come with clearer controls
          and fewer interruptions while an idea is taking shape.
        </p>
        <p>
          Inkvelo will keep evolving around the work people want to make, and
          the details that help them make it with confidence.
        </p>
      </div>
    </section>
  );
}
