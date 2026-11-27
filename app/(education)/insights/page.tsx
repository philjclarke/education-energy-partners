import type { Metadata } from "next";
import { SliceZone } from "@prismicio/react";
import { getPreviewRef } from "@prismicio/next";
import { components } from "@/slices";
import { getPage, seo } from "@/lib/pages";

/** Insights landing. Content is the Prismic page with UID "insights" (its Article List slice lists the articles). */
export default async function InsightsPage() {
  const previewRef = await getPreviewRef();
  const page = await getPage("insights", undefined, previewRef);
  return <SliceZone slices={page.data.slices} components={components} context={{ section: "education", previewRef }} />;
}

export async function generateMetadata(): Promise<Metadata> {
  return seo(await getPage("insights", undefined, await getPreviewRef()), "Insights");
}
