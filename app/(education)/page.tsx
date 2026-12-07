import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import { SliceZone } from "@prismicio/react";
import { cacheTagPrismicPages, getPreviewRef } from "@prismicio/next";
import { createClient } from "@/prismicio";
import { components } from "@/slices";

/** Education homepage. All content comes from the Prismic "Homepage" document. */
export default async function HomePage() {
  const previewRef = await getPreviewRef();
  const page = await getPage(previewRef);
  return <SliceZone slices={page.data.slices} components={components} context={{ section: "education", previewRef }} />;
}

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage(await getPreviewRef());
  return {
    title: { absolute: page.data.meta_title ?? "Education Energy Partners" },
    description: page.data.meta_description ?? undefined,
    openGraph: {
      images: [page.data.meta_image.url ? { url: page.data.meta_image.url } : { url: "/opengraph-image", width: 1200, height: 630 }],
    },
  };
}

async function getPage(ref?: string) {
  "use cache";
  cacheLife("max");
  const client = createClient();
  const page = await client.getSingle("homepage", { ref }).catch(() => notFound());
  cacheTagPrismicPages([page]);
  return page;
}
