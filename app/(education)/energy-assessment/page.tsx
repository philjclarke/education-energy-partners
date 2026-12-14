import type { Metadata } from "next";
import type { ImageField } from "@prismicio/client";
import { PrismicNextImage } from "@prismicio/next";
import { Hero } from "@/components/sections/Hero";
import { Assessment } from "@/components/assessment/Assessment";

export const metadata: Metadata = {
  title: "Energy Opportunity Assessment",
  description: "Find your school or trust, answer a few questions and receive a personalised Energy Opportunity Report.",
  alternates: { canonical: "/energy-assessment" },
};

/**
 * Hero photo from the Prismic media library (tagged "placeholder").
 * This page is not managed in Prismic, so to change the photo, swap these details
 * for another asset's (id, url, size and alt text from the media library).
 */
const HERO_PHOTO: ImageField = {
  id: "Qyw0Qx0Pns8WY1pa",
  url: "https://images.prismic.io/0c7c6562/Qyw0Qx0Pns8WY1pa_placeholder-school-building.jpg?auto=format,compress",
  alt: "Brick school building framed by trees",
  copyright: "Placeholder photo: Goodrich Kingrey / Unsplash",
  dimensions: { width: 1800, height: 1227 },
  edit: { x: 0, y: 0, zoom: 1, background: "transparent" },
};

/** The assessment. Linked from every "Discover Your Potential Savings" CTA. */
export default function EnergyAssessmentPage() {
  return (
    <>
      <Hero
        eyebrow="Energy Opportunity Assessment"
        heading="Discover Your Potential Savings"
        body="Find your school or trust, tell us a little about its energy needs and receive a personalised Energy Opportunity Report."
        qualifier="It takes about five minutes. Your report will identify areas to explore; it is not a binding quote or verified savings forecast."
        image={<PrismicNextImage field={HERO_PHOTO} fill sizes="50vw" priority />}
        mediaDesktopOnly
      />
      <Assessment />
    </>
  );
}
