import Hero from "./sections/Hero";
import Weight from "./sections/Weight";
import Spacing from "./sections/Spacing";
import Hierarchy from "./sections/Hierarchy";
import Rotation from "./sections/Rotation";
import TextStyles from "./sections/TextStyles";
import Closing from "./sections/Closing";
import styles from "./typography.module.scss";

export default function Typography() {
  return (
    <main className={styles.page}>
      <Hero />
      <Weight />
      <Spacing />
      <Hierarchy />
      <Rotation />
      <TextStyles />
      <Closing />
    </main>
  );
}
