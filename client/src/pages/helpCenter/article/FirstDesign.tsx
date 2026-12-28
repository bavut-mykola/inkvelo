import Contents from "./Contents";
import Instructions from "./Instructions";
import styles from "./article.module.scss";

export default function FirstDesign() {
  return (
    <main className={styles.article}>
      <header>
        <a href="/help-center">Help Center / Getting started</a>
        <h1>Creating your first design file</h1>
        <p>From a blank workspace to a finished graphic you can export.</p>
        <small>Getting started · 6 min read</small>
      </header>
      <div className={styles.layout}>
        <article>
          <Instructions />
          <section className={styles.checklist}>
            <h2>Before you finish</h2>
            <ul>
              <li>Name the file and the frame.</li>
              <li>Check the layer order and text alignment.</li>
              <li>Open the export to verify the result.</li>
            </ul>
          </section>
          <section className={styles.related}>
            <h2>Keep learning</h2>
            <a href="#editor">Getting familiar with the Inkvelo editor</a>
            <a href="#layers">Working with layers and groups</a>
            <a href="/help-center">Back to Help Center</a>
          </section>
        </article>
        <Contents />
      </div>
    </main>
  );
}
