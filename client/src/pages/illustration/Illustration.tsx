import Hero from "./sections/Hero";
import Curves from "./sections/Curves";
import Shapes from "./sections/Shapes";
import Depth from "./sections/Depth";
import Studies from "./sections/Studies";
import Closing from "./sections/Closing";
import styles from "./illustration.module.scss";

export default function Illustration() {
  return (
    <main className={styles.page}>
      <Hero />
      <Curves />
      <Shapes />
      <Depth />
      <Studies />
      <Closing />
    </main>
  );
}
