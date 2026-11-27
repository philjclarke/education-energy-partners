import type { Metadata } from "next";
import { SliceZone } from "@prismicio/react";
import { getPreviewRef } from "@prismicio/next";
import { isFilled } from "@prismicio/client";
import { components } from "@/slices";
import { getAllPages, getPage, PLACEHOLDER, seo } from "@/lib/pages";

/** Child education pages, e.g. /solutions/solar, /funding/compare. The parent is set in Prismic. */
export default async function ChildPage({ params }: PageProps<"/[uid]/[child]">) {
  const { uid, child } = await params;
  const previewRef = await getPreviewRef();
  const page = await getPage(child, uid, previewRef);
  return <SliceZone slices={page.data.slices} components={components} context={{ section: "education", previewRef }} />;
}

export async function generateMetadata({ params }: PageProps<"/[uid]/[child]">): Promise<Metadata> {
  const { uid, child } = await params;
  const page = await getPage(child, uid, await getPreviewRef());
  return seo(page, page.uid);
}

export async function generateStaticParams() {
  const params = (await getAllPages()).flatMap((p) =>
    isFilled.contentRelationship(p.data.parent) && p.data.parent.uid ? [{ uid: p.data.parent.uid, child: p.uid }] : [],
  );
  return params.length ? params : [{ uid: PLACEHOLDER, child: PLACEHOLDER }];
}
