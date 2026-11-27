import type { Content } from "@prismicio/client";
import type { SliceComponentProps } from "@prismicio/react";
import { ArticleGrid } from "@/components/insights/ArticleCard";
import { ArticleExplorer } from "@/components/insights/ArticleExplorer";
import { TextLink } from "@/components/ui/Button";
import { categoryOf, toSummary } from "@/lib/articles";
import { getArticles } from "@/lib/pages";
import { heading, isFilled, opt } from "@/lib/prismic-helpers";
import type { SliceContext } from "@/lib/pages";

export type ArticleListProps = SliceComponentProps<Content.ArticleListSlice, SliceContext>;

/**
 * Lists knowledge hub articles, newest first.
 * With filters on, readers can search and pick a topic; otherwise it is a short "further reading" row.
 */
export default async function ArticleList({ slice, context }: ArticleListProps) {
  const p = slice.primary;
  const categoryId = isFilled.contentRelationship(p.category) ? p.category.id : undefined;
  const all = await getArticles(context?.previewRef, categoryId);
  // On the full hub (filters on), featured articles lead; short "further reading" rows stay newest first.
  const ordered = p.show_filters ? [...all].sort((x, y) => Number(y.data.featured) - Number(x.data.featured)) : all;
  const articles = (p.limit ? ordered.slice(0, p.limit) : ordered).map(toSummary);
  if (!articles.length) return null;

  const categories = new Map<string, string>();
  for (const a of all) {
    const c = categoryOf(a);
    if (c) categories.set(c.uid, c.name);
  }
  const showAllLink = !p.show_filters && all.length > articles.length;
  const categoryUid = categoryId ? categoryOf(all[0])?.uid : undefined;

  return (
    <section className="section" data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
      <div className="container" style={{ display: "grid", gap: "2rem" }}>
        <header style={{ display: "grid", gap: "0.75rem", maxWidth: "62ch" }}>
          {opt(p.eyebrow) && <p className="eyebrow">{p.eyebrow}</p>}
          <h2 className="h2">{heading(p.heading) || "Insights"}</h2>
          {opt(p.intro) && <p className="lede muted">{p.intro}</p>}
        </header>
        {p.show_filters ? (
          <ArticleExplorer
            articles={articles}
            categories={[...categories].map(([uid, name]) => ({ uid, name })).sort((a, b) => a.name.localeCompare(b.name))}
          />
        ) : (
          <ArticleGrid articles={articles} />
        )}
        {(showAllLink || !p.show_filters) && (
          <TextLink href={categoryUid ? `/insights/category/${categoryUid}` : "/insights"}>
            {categoryUid ? "More on this topic" : "All insights"}
          </TextLink>
        )}
      </div>
    </section>
  );
}
