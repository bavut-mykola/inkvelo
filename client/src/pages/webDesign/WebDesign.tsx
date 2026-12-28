import Hero from "./sections/Hero";
import Wireframe from "./sections/Wireframe";
import Layouts from "./sections/Layouts";
import Components from "./sections/Components";
import Precision from "./sections/Precision";
import Examples from "./sections/Examples";
import Closing from "./sections/Closing";
import styles from "./webDesign.module.scss";

export default function WebDesign() {
  return (
    <main className={styles.page}>
      <Hero />
      <Wireframe />
      <Layouts />
      <Components />
      <Precision />
      <Examples />
      <Closing />
    </main>
  );
}
