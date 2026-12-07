import type { Metadata } from "next";
import Link from "next/link";
import { asText, isFilled } from "@prismicio/client";
import { PrismicRichText, SliceZone } from "@prismicio/react";
import { getPreviewRef } from "@prismicio/next";
import { components } from "@/slices";
import { CtaBand } from "@/components/sections/CtaBand";
import { ArticleGrid } from "@/components/insights/ArticleCard";
import { Tag } from "@/components/ui/Tag";
import { categoryOf, readingTime, toSummary } from "@/lib/articles";
import { getArticle, getArticles, PLACEHOLDER, seo } from "@/lib/pages";
import { SITE_URL, toHref, ukDate } from "@/lib/prismic-helpers";
import styles from "./article.module.css";

/** Knowledge hub article. All content comes from the Prismic "Article" document. */
export default async function ArticlePage({ params }: PageProps<"/insights/[uid]">) {
  const { uid } = await params;
  const previewRef = await getPreviewRef();
  const article = await getArticle(uid, previewRef);
  const d = article.data;
  const category = categoryOf(article);
  const related = (await getArticles(previewRef, isFilled.contentRelationship(d.category) ? d.category.id : undefined))
    .filter((a) => a.id !== article.id)
    .slice(0, 3)
    .map(toSummary);
  const isPolicy = category?.uid === "policy-and-procurement";
  const sources = d.sources.filter((s) => isFilled.link(s.url));

  // Structured data for search engines: the article itself and its breadcrumb trail.
  const url = `${SITE_URL}/insights/${article.uid}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: asText(d.title),
      description: d.excerpt ?? undefined,
      datePublished: d.published_date ?? undefined,
      dateModified: d.reviewed_date ?? d.published_date ?? undefined,
      author: { "@type": "Organization", name: d.author || "EEP Editorial Team" },
      publisher: { "@type": "Organization", name: "Education Energy Partners", url: SITE_URL },
      mainEntityOfPage: url,
      articleSection: category?.name,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: "Insights", item: `${SITE_URL}/insights` },
        ...(category ? [{ name: category.name, item: `${SITE_URL}/insights/category/${category.uid}` }] : []),
        { name: asText(d.title), item: url },
      ].map((crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <article className={styles.article}>
        <header className={styles.header}>
          <div className={`container ${styles.headInner}`}>
            <nav aria-label="Breadcrumb" className={styles.crumbs}>
              <ol>
                <li>
                  <Link href="/insights">Insights</Link>
                </li>
                {category && (
                  <li>
                    <Link href={`/insights/category/${category.uid}`}>{category.name}</Link>
                  </li>
                )}
              </ol>
            </nav>
            <h1 className={styles.title}>{asText(d.title)}</h1>
            {d.excerpt && <p className={styles.standfirst}>{d.excerpt}</p>}
            <dl className={styles.meta}>
              <div>
                <dt>By</dt>
                <dd>{d.author || "EEP Editorial Team"}</dd>
              </div>
              {d.published_date && (
                <div>
                  <dt>Published</dt>
                  <dd>{ukDate(d.published_date)}</dd>
                </div>
              )}
              {d.reviewed_date && (
                <div>
                  <dt>Last reviewed</dt>
                  <dd>{ukDate(d.reviewed_date)}</dd>
                </div>
              )}
              <div>
                <dt>Reading time</dt>
                <dd>{readingTime(article)}</dd>
              </div>
            </dl>
            {isPolicy && d.reviewed_date && <Tag kind="policy">Policy checked {ukDate(d.reviewed_date)}</Tag>}
          </div>
        </header>

        <div className={`container ${styles.layout}`}>
          <div className={styles.body}>
            <PrismicRichText field={d.body} />
            <p className={styles.disclaimer}>
              This article is an educational explainer, not financial, legal or technical advice, and does not describe a
              completed EEP project. Policy details can change: check the live sources before acting.
            </p>
          </div>

          <aside className={styles.aside} aria-label="Sources and next steps">
            {sources.length > 0 && (
              <section className={styles.sources} aria-labelledby="sources-heading">
                <h2 id="sources-heading" className={styles.asideHeading}>
                  Sources and further reading
                </h2>
                <ul>
                  {sources.map((s) => (
                    <li key={toHref(s.url)}>
                      {s.publisher && <p className={styles.publisher}>{s.publisher}</p>}
                      <a href={toHref(s.url)} target="_blank" rel="noopener noreferrer">
                        {s.title || toHref(s.url)}
                        <span className="visually-hidden"> (opens in a new tab)</span>
                      </a>
                      {s.checked && <p className={styles.checked}>Last checked {ukDate(s.checked)}</p>}
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <section className={styles.next} aria-labelledby="next-heading">
              <h2 id="next-heading" className={styles.asideHeading}>
                Explore your own site
              </h2>
              <p>Find your school or trust and receive a personalised Energy Opportunity Report.</p>
              <Link href="/energy-assessment" className={styles.nextLink}>
                Discover Your Potential Savings
              </Link>
            </section>
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section on-white" aria-labelledby="related-heading">
          <div className={`container ${styles.related}`}>
            <h2 id="related-heading" className="h2">
              Related insights
            </h2>
            <ArticleGrid articles={related} />
          </div>
        </section>
      )}

      {d.slices.length > 0 ? (
        <SliceZone slices={d.slices} components={components} context={{ section: "education", previewRef }} />
      ) : (
        <CtaBand
          tone="navy"
          eyebrow="Energy alerts"
          heading="Energy updates worth opening"
          body="Receive practical updates on funding, DfE guidance, school energy procurement and new opportunities to reduce electricity costs."
          cta={{ label: "Sign Up for Energy Alerts & Updates", href: "/alerts" }}
        />
      )}
    </>
  );
}

export async function generateMetadata({ params }: PageProps<"/insights/[uid]">): Promise<Metadata> {
  const { uid } = await params;
  const article = await getArticle(uid, await getPreviewRef());
  return seo(article, asText(article.data.title), "article");
}

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.length ? articles.map((a) => ({ uid: a.uid })) : [{ uid: PLACEHOLDER }];
}
