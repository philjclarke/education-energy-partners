import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import { filter, isFilled, type PrismicDocument } from "@prismicio/client";
import { cacheTagPrismicPages } from "@prismicio/next";
import { createClient } from "@/prismicio";
import type { ArticleDocument, PageDocument, PartnerPageDocument } from "@/prismicio-types";

/** Passed to every slice through <SliceZone context>. */
export type SliceContext = {
  /** Partner pages render heroes dark, to match the partner section. */
  section?: "education" | "partner";
  /** Active Prismic preview ref, for slices that fetch their own content. */
  previewRef?: string;
};

/** generateStaticParams must return at least one entry with Cache Components. */
export const PLACEHOLDER = "__placeholder__";

// ---------- Pages ----------

/** An education page by UID. `parentUid` must match its parent (or be absent for top-level pages). */
export async function getPage(uid: string, parentUid: string | undefined, ref?: string) {
  "use cache";
  cacheLife("max");
  if (uid === PLACEHOLDER) notFound();
  const page = await createClient()
    .getByUID("page", uid, { ref })
    .catch(() => notFound());
  const actualParent = isFilled.contentRelationship(page.data.parent) ? page.data.parent.uid : undefined;
  if (actualParent !== parentUid) notFound();
  cacheTagPrismicPages([page]);
  return page;
}

export async function getPartnerPage(uid: string, ref?: string) {
  "use cache";
  cacheLife("max");
  if (uid === PLACEHOLDER) notFound();
  const page = await createClient()
    .getByUID("partner_page", uid, { ref })
    .catch(() => notFound());
  cacheTagPrismicPages([page]);
  return page;
}

/** All education pages, for generateStaticParams. */
export async function getAllPages() {
  "use cache";
  cacheLife("max");
  const pages = await createClient().getAllByType("page").catch(() => [] as PageDocument[]);
  cacheTagPrismicPages(pages);
  return pages;
}

export async function getAllPartnerPages() {
  "use cache";
  cacheLife("max");
  const pages = await createClient()
    .getAllByType("partner_page")
    .catch(() => [] as PartnerPageDocument[]);
  cacheTagPrismicPages(pages);
  return pages;
}

// ---------- Articles ----------

const ARTICLE_LINKS = ["category.name", "category.uid"];

export async function getArticle(uid: string, ref?: string) {
  "use cache";
  cacheLife("max");
  if (uid === PLACEHOLDER) notFound();
  const article = await createClient()
    .getByUID("article", uid, { ref, fetchLinks: ARTICLE_LINKS })
    .catch(() => notFound());
  cacheTagPrismicPages([article]);
  return article;
}

/** Articles newest first, optionally limited to one category document ID. */
export async function getArticles(ref?: string, categoryId?: string) {
  "use cache";
  cacheLife("max");
  const articles = await createClient()
    .getAllByType("article", {
      ref,
      fetchLinks: ARTICLE_LINKS,
      filters: categoryId ? [filter.at("my.article.category", categoryId)] : [],
      orderings: [
        { field: "my.article.published_date", direction: "desc" },
        { field: "document.first_publication_date", direction: "desc" },
      ],
    })
    .catch(() => [] as ArticleDocument[]);
  cacheTagPrismicPages(articles);
  return articles;
}

export async function getCategory(uid: string, ref?: string) {
  "use cache";
  cacheLife("max");
  if (uid === PLACEHOLDER) notFound();
  const category = await createClient()
    .getByUID("category", uid, { ref })
    .catch(() => notFound());
  cacheTagPrismicPages([category]);
  return category;
}

export async function getCategories(ref?: string) {
  "use cache";
  cacheLife("max");
  const categories = await createClient()
    .getAllByType("category", { ref, orderings: [{ field: "my.category.name", direction: "asc" }] })
    .catch(() => []);
  cacheTagPrismicPages(categories);
  return categories;
}

// ---------- Metadata ----------

type SeoDoc = PrismicDocument<{
  meta_title?: string | null;
  meta_description?: string | null;
  meta_image?: { url?: string | null };
}>;

/** SEO fields → Next metadata. `fallback` is used when the editor leaves the title empty. */
export function seo(doc: SeoDoc, fallback: string, type: "website" | "article" = "website"): Metadata {
  const { meta_title, meta_description, meta_image } = doc.data;
  const title = meta_title || `${fallback} | Education Energy Partners`;
  return {
    title: { absolute: title },
    description: meta_description ?? undefined,
    alternates: doc.url ? { canonical: doc.url } : undefined,
    openGraph: {
      type,
      title,
      description: meta_description ?? undefined,
      url: doc.url ?? undefined,
      // Falls back to the site-wide share image (app/opengraph-image.tsx).
      images: [meta_image?.url ? { url: meta_image.url } : { url: "/opengraph-image", width: 1200, height: 630 }],
    },
  };
}
