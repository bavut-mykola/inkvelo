import Hero from "./sections/Hero";
import Palette from "./sections/Palette";
import Gradients from "./sections/Gradients";
import Moods from "./sections/Moods";
import Variables from "./sections/Variables";
import Harmony from "./sections/Harmony";
import Closing from "./sections/Closing";
import styles from "./colourTools.module.scss";

export default function ColourTools() {
  return (
    <main className={styles.page}>
      <Hero />
      <Palette />
      <Gradients />
      <Moods />
      <Variables />
      <Harmony />
      <Closing />
    </main>
  );
}
