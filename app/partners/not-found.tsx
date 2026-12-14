import type { Metadata } from "next";
import { NotFoundHero } from "@/components/sections/NotFoundHero";

export const metadata: Metadata = { title: "Page not found" };

/** Shown inside the partner layout, which already supplies the header and footer. */
export default function PartnerNotFound() {
  return <NotFoundHero partner />;
}
