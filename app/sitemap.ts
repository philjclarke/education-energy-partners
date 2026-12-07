import type { MetadataRoute } from "next";
import { getAllPages, getAllPartnerPages, getArticles, getCategories } from "@/lib/pages";
import { SITE_URL } from "@/lib/prismic-helpers";

/**
 * XML sitemap of every published page. The prototype is hidden from search engines
 * (see app/robots.ts), so this only matters once the site is opened up for launch.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [pages, partnerPages, articles, categories] = await Promise.all([
    getAllPages(),
    getAllPartnerPages(),
    getArticles(),
    getCategories(),
  ]);
  const fixed = ["/", "/partners", "/energy-assessment"].map((path) => ({ url: SITE_URL + path }));
  const docs = [...pages, ...partnerPages, ...articles, ...categories]
    .filter((doc) => doc.url)
    .map((doc) => ({ url: SITE_URL + doc.url, lastModified: doc.last_publication_date }));
  return [...fixed, ...docs];
}
