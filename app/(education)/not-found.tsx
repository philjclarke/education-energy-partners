import type { Metadata } from "next";
import { NotFoundHero } from "@/components/sections/NotFoundHero";

export const metadata: Metadata = { title: "Page not found" };

/** Shown inside the education layout, which already supplies the header and footer. */
export default function EducationNotFound() {
  return <NotFoundHero />;
}
