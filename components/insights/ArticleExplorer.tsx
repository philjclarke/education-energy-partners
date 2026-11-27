"use client";

import { useId, useMemo, useState } from "react";
import type { ArticleSummary } from "@/lib/articles";
import { ArticleGrid } from "./ArticleCard";
import styles from "./ArticleExplorer.module.css";

/** Knowledge hub search and category chips. Filtering happens in the browser; every article is in the HTML. */
export function ArticleExplorer({
  articles,
  categories,
}: {
  articles: ArticleSummary[];
  categories: { uid: string; name: string }[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const searchId = useId();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter(
      (a) =>
        (!category || a.category?.uid === category) &&
        (!q || `${a.title} ${a.excerpt} ${a.category?.name ?? ""}`.toLowerCase().includes(q)),
    );
  }, [articles, query, category]);

  return (
    <div className={styles.explorer}>
      <div className={styles.controls}>
        <div className={styles.search}>
          <label htmlFor={searchId} className={styles.label}>
            Search articles
          </label>
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. PPA, battery, procurement"
            className={styles.input}
            autoComplete="off"
          />
        </div>
        <div role="group" aria-label="Filter by topic" className={styles.chips}>
          <button type="button" className={styles.chip} aria-pressed={category === null} onClick={() => setCategory(null)}>
            All topics
          </button>
          {categories.map((c) => (
            <button
              key={c.uid}
              type="button"
              className={styles.chip}
              aria-pressed={category === c.uid}
              onClick={() => setCategory(category === c.uid ? null : c.uid)}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <p className={styles.count} aria-live="polite">
        {results.length === articles.length
          ? `${articles.length} articles`
          : `${results.length} of ${articles.length} articles`}
      </p>

      {results.length ? (
        <ArticleGrid articles={results} />
      ) : (
        <div className={styles.empty}>
          <p>No articles match your search.</p>
          <button
            type="button"
            className={styles.reset}
            onClick={() => {
              setQuery("");
              setCategory(null);
            }}
          >
            Clear search and filters
          </button>
        </div>
      )}
    </div>
  );
}
