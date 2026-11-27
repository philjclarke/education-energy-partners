import type { Metadata } from "next";
import { SliceZone } from "@prismicio/react";
import { getPreviewRef } from "@prismicio/next";
import { isFilled } from "@prismicio/client";
import { components } from "@/slices";
import { getAllPages, getPage, PLACEHOLDER, seo } from "@/lib/pages";

/** Top-level education pages, e.g. /solutions, /funding, /about, /contact. */
export default async function Page({ params }: PageProps<"/[uid]">) {
  const { uid } = await params;
  const previewRef = await getPreviewRef();
  const page = await getPage(uid, undefined, previewRef);
  return <SliceZone slices={page.data.slices} components={components} context={{ section: "education", previewRef }} />;
}

export async function generateMetadata({ params }: PageProps<"/[uid]">): Promise<Metadata> {
  const { uid } = await params;
  const page = await getPage(uid, undefined, await getPreviewRef());
  return seo(page, page.uid);
}

export async function generateStaticParams() {
  const pages = (await getAllPages()).filter((p) => !isFilled.contentRelationship(p.data.parent));
  return pages.length ? pages.map((p) => ({ uid: p.uid })) : [{ uid: PLACEHOLDER }];
}
