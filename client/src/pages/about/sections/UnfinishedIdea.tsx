import styles from "../about.module.scss";

export default function UnfinishedIdea() {
  return (
    <section className={styles.essay}>
      <header>
        <h2>Stay with the<br />unfinished idea.</h2>
        <p>Leave space for the next version.</p>
      </header>
      <div>
        <p>
          A first draft gives you something to respond to. A shape that felt
          right in your head may look too heavy on the canvas. A headline may
          need less space than you expected. Seeing those relationships gives
          you a better question to work on.
        </p>
        <p>
          Keep an earlier arrangement nearby while you try a new one. Duplicate
          the frame, move the parts around and compare the two at the same scale.
          The comparison makes it easier to see whether a change improved the
          design or simply made it different.
        </p>
        <p>
          Some drafts are worth keeping for the small decisions they contain.
          A colour pairing, a good line break or an unexpectedly balanced shape
          can find a home in another piece of work.
        </p>
      </div>
    </section>
  );
}
