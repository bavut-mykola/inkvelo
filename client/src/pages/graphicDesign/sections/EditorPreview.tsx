import editor from "../../../assets/graphic-design/editor/editor-preview.png";
import styles from "../graphicDesign.module.scss";

function EditorPreview() {
  return (
    <section className={styles.editor}>
      <h2>Your tools. Your imagination.</h2>
      <p>Arrange layers and refine fills, strokes and effects in the Inkvelo editor.</p>
      <img src={editor} width="2560" height="1244" loading="lazy"
        alt="Inkvelo editor with the Form in Motion poster selected and advanced stroke controls open" />
    </section>
  );
}

export default EditorPreview;
