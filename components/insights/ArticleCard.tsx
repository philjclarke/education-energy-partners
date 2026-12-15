import Link from "next/link";
import type { ArticleSummary } from "@/lib/articles";
import styles from "./ArticleCard.module.css";

/** Knowledge hub card. The whole card is one link; the title is the accessible name. */
export function ArticleCard({ article, headingLevel = 3 }: { article: ArticleSummary; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className={styles.card}>
      <p className={styles.category}>
        {article.category?.name ?? "Insight"}
        {article.featured && <span className={styles.featured}>Featured</span>}
      </p>
      <H className={styles.title}>
        <Link href={article.href} className={styles.link}>
          {article.title}
        </Link>
      </H>
      <p className={styles.excerpt}>{article.excerpt}</p>
      <p className={styles.meta}>
        {article.date && <span>Published {article.date}</span>}
        {article.date && <span aria-hidden="true">·</span>}
        <span>{article.readingTime}</span>
      </p>
    </article>
  );
}

export function ArticleGrid({ articles }: { articles: ArticleSummary[] }) {
  return (
    <ul className={styles.grid}>
      {articles.map((a) => (
        <li key={a.id}>
          <ArticleCard article={a} />
        </li>
      ))}
    </ul>
  );
}
