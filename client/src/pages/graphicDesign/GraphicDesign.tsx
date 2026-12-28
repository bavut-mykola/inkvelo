import Hero from "./sections/Hero";
import Studies from "./sections/Studies";
import DesignProcess from "./sections/DesignProcess";
import EditorPreview from "./sections/EditorPreview";
import Typography from "./sections/Typography";
import Closing from "./sections/Closing";
import styles from "./graphicDesign.module.scss";

function GraphicDesign() {
  return (
    <main className={styles.page}>
      <Hero />
      <Studies />
      <DesignProcess />
      <EditorPreview />
      <Typography />
      <Closing />
    </main>
  );
}

export default GraphicDesign;
