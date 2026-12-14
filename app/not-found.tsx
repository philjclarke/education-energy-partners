import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { NotFoundHero } from "@/components/sections/NotFoundHero";

export const metadata: Metadata = { title: "Page not found" };

/** Fallback for addresses outside both sections. The sections have their own not-found pages inside their layouts. */
export default function NotFound() {
  return (
    <>
      <SiteHeader variant="education" />
      <main id="main">
        <NotFoundHero />
      </main>
      <SiteFooter />
    </>
  );
}
