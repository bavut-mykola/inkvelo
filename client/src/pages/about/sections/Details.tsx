import styles from "../about.module.scss";

export default function Details() {
  return (
    <section className={styles.essay}>
      <header>
        <h2>Make the details<br />work together.</h2>
        <p>Small decisions shape the whole.</p>
      </header>
      <div>
        <p>
          Precision becomes useful when it serves a visual intention. Start with
          the relationship you want people to notice: a title that belongs with
          an image, a sequence that reads in order, or a group of objects that
          feels connected. Then adjust the alignment, spacing and scale to make
          that relationship easier to see.
        </p>
        <p>
          Once a decision works, carry it through the rest of the design. A shared
          text style can keep headings consistent, and a component can give
          recurring elements the same structure. Check the places where the
          content changes, because a longer label or a different image can expose
          where the pattern needs more room.
        </p>
        <p>
          Zoom out for one last look. Notice where your eye lands first and
          where it goes next. If that order feels clear, the small decisions
          are doing their job.
        </p>
      </div>
    </section>
  );
}
