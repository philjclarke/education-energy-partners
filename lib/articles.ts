import { asText, isFilled } from "@prismicio/client";
import type { ArticleDocument } from "@/prismicio-types";
import { ukDate } from "@/lib/prismic-helpers";

/** Plain data for article cards (safe to pass to client components). */
export type ArticleSummary = {
  id: string;
  href: string;
  title: string;
  excerpt: string;
  category?: { uid: string; name: string };
  date: string;
  readingTime: string;
  featured: boolean;
};

/** Minutes at ~200 words per minute, never less than one. */
export function readingTime(article: ArticleDocument): string {
  const words = asText(article.data.body).split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

export function categoryOf(article: ArticleDocument) {
  const c = article.data.category;
  if (!isFilled.contentRelationship(c) || !c.uid) return undefined;
  const data = (c as { data?: { name?: Parameters<typeof asText>[0] } }).data;
  return { uid: c.uid, name: data?.name ? asText(data.name) : c.uid.replace(/-/g, " ") };
}

export function toSummary(article: ArticleDocument): ArticleSummary {
  return {
    id: article.id,
    href: article.url ?? `/insights/${article.uid}`,
    title: asText(article.data.title),
    excerpt: article.data.excerpt ?? "",
    category: categoryOf(article),
    date: ukDate(article.data.reviewed_date ?? article.data.published_date),
    readingTime: readingTime(article),
    featured: Boolean(article.data.featured),
  };
}
