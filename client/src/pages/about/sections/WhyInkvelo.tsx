import styles from "../about.module.scss";

export default function WhyInkvelo() {
  return (
    <section className={styles.why}>
      <p className={styles.label}>Why Inkvelo exists</p>
      <h2>
        Creativity should <span>feel natural.</span> Your tools should help you
        express ideas, not stand in their way.
      </h2>
      <div>
        <p>
          A design often starts before you have words for it. You might move
          two shapes together, try a different proportion, or set a line of type
          just to see how it feels. Inkvelo is built to keep those small
          experiments close at hand.
        </p>
        <p>
          As an idea takes shape, the tools should follow its needs. The same
          workspace should let you explore freely, organize the parts, and make
          exact decisions about colour, spacing and type. That continuity is
          what gives an experiment a chance to become real work.
        </p>
      </div>
      <p>
        The technology earns its place when it makes a creative decision easier
        to see. A guide reveals a relationship, a layer name explains what
        belongs where, and a preview makes an edit easier to judge.
      </p>
    </section>
  );
}
