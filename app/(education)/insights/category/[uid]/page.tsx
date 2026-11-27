import type { Metadata } from "next";
import Link from "next/link";
import { asText } from "@prismicio/client";
import { SliceZone } from "@prismicio/react";
import { getPreviewRef } from "@prismicio/next";
import { components } from "@/slices";
import { Hero } from "@/components/sections/Hero";
import { CtaBand } from "@/components/sections/CtaBand";
import { ArticleGrid } from "@/components/insights/ArticleCard";
import { toSummary } from "@/lib/articles";
import { getArticles, getCategories, getCategory, PLACEHOLDER, seo } from "@/lib/pages";
import styles from "./category.module.css";

/** One knowledge hub topic: its articles, plus links to the other topics. */
export default async function CategoryPage({ params }: PageProps<"/insights/category/[uid]">) {
  const { uid } = await params;
  const previewRef = await getPreviewRef();
  const category = await getCategory(uid, previewRef);
  const [articles, categories] = await Promise.all([getArticles(previewRef, category.id), getCategories(previewRef)]);
  const name = asText(category.data.name);

  return (
    <>
      <Hero
        eyebrow="Insights"
        heading={name}
        body={category.data.description ?? ""}
        secondary={{ label: "All insights", href: "/insights" }}
      />
      <section className="section on-white" aria-label={`${name} articles`}>
        <div className={`container ${styles.wrap}`}>
          {articles.length ? (
            <ArticleGrid articles={articles.map(toSummary)} />
          ) : (
            <p className="muted">There are no articles in this topic yet.</p>
          )}
          <nav aria-label="Other topics" className={styles.topics}>
            <p className={styles.label}>Other topics</p>
            <ul>
              {categories
                .filter((c) => c.id !== category.id)
                .map((c) => (
                  <li key={c.id}>
                    <Link href={`/insights/category/${c.uid}`}>{asText(c.data.name)}</Link>
                  </li>
                ))}
            </ul>
          </nav>
        </div>
      </section>
      {category.data.slices.length > 0 ? (
        <SliceZone slices={category.data.slices} components={components} context={{ section: "education", previewRef }} />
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

export async function generateMetadata({ params }: PageProps<"/insights/category/[uid]">): Promise<Metadata> {
  const { uid } = await params;
  const category = await getCategory(uid, await getPreviewRef());
  return seo(category, asText(category.data.name));
}

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.length ? categories.map((c) => ({ uid: c.uid })) : [{ uid: PLACEHOLDER }];
}
