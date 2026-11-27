import type { Metadata } from "next";
import { SliceZone } from "@prismicio/react";
import { getPreviewRef } from "@prismicio/next";
import { components } from "@/slices";
import { getAllPartnerPages, getPartnerPage, PLACEHOLDER, seo } from "@/lib/pages";

/** Partner section pages: /partners/education-market, /partners/partnership-model, /partners/contact. */
export default async function PartnerPage({ params }: PageProps<"/partners/[uid]">) {
  const { uid } = await params;
  const previewRef = await getPreviewRef();
  const page = await getPartnerPage(uid, previewRef);
  return <SliceZone slices={page.data.slices} components={components} context={{ section: "partner", previewRef }} />;
}

export async function generateMetadata({ params }: PageProps<"/partners/[uid]">): Promise<Metadata> {
  const { uid } = await params;
  return seo(await getPartnerPage(uid, await getPreviewRef()), "Partner with EEP");
}

export async function generateStaticParams() {
  const pages = await getAllPartnerPages();
  return pages.length ? pages.map((p) => ({ uid: p.uid })) : [{ uid: PLACEHOLDER }];
}
