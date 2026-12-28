import type { articles } from "../articles";
import styles from "../helpCenter.module.scss";

type Props = {
  items: typeof articles;
  searching: boolean;
  onReset: () => void;
};

export default function ArticleList({ items, searching, onReset }: Props) {
  return (
    <section className={styles.articles} id="articles">
      <h2>{searching ? "Search results" : "Popular articles."}</h2>
      <p aria-live="polite">
        {searching
          ? items.length ? `${items.length} ${items.length === 1 ? "result" : "results"}` : "No matching articles."
          : "Practical answers for the tasks you’ll come back to most."}
      </p>
      {items.map(({ title, description, href, category }) => (
        <a key={title} href={href}>
          <span><strong>{title}</strong>{description}</span>
          <span>{category}</span>
          <span aria-hidden="true">↗</span>
        </a>
      ))}
      <a href="#articles" onClick={onReset}>View all articles</a>
    </section>
  );
}
