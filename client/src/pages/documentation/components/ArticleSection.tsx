import type { Section } from "../articles";
import styles from "../documentation.module.scss";

export default function ArticleSection({ section }: { section: Section }) {
  const { id, title, text, bullets, steps, images, caption, callout } = section;

  return (
    <section id={id}>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
      {bullets && <ul>{bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
      {steps && (
        <>
          <ol>{steps.map((step) => <li key={step}>{step}</li>)}</ol>
          <div className={styles.shortcut}><kbd>F</kbd> Frame tool</div>
        </>
      )}
      {images && (
        <figure>
          {images.map(({ src, alt, width, height }) => (
            <img key={src} src={src} alt={alt} width={width} height={height} loading="lazy" />
          ))}
          <figcaption>{caption}</figcaption>
        </figure>
      )}
      {callout && <aside><strong>{callout.label}</strong>{callout.text}</aside>}
    </section>
  );
}
