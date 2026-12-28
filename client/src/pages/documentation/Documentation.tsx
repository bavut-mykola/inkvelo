import { introduction, type Article } from "./articles";
import Search from "./components/Search";
import Sidebar from "./components/Sidebar";
import Contents from "./components/Contents";
import ArticleSection from "./components/ArticleSection";
import ArticleFooter from "./components/ArticleFooter";
import styles from "./documentation.module.scss";

export default function Documentation({ article }: { article: Article }) {
  const isIntro = article.path === introduction.path;

  return (
    <main className={styles.page}>
      <div className={styles.grid}>
        <a href="/" className={styles.back}>← Back to Inkvelo</a>
        <Search />
        <Sidebar isIntro={isIntro} />
        <article>
          <header>
            <a href={introduction.path}>Documentation</a> / {article.category} / {article.title}
            <h1>{article.title}</h1>
            <p>{article.summary}</p>
          </header>
          {article.sections.map((section) => <ArticleSection key={section.id} section={section} />)}
          <ArticleFooter isIntro={isIntro} />
        </article>
        <Contents sections={article.sections} />
      </div>
    </main>
  );
}
