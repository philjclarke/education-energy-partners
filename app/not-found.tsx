import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Hero } from "@/components/sections/Hero";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <SiteHeader variant="education" />
      <main id="main">
        <Hero
          eyebrow="Page not found"
          heading="We could not find that page"
          body="The page may have moved, or the address may be mistyped. These links are a good place to start."
          primary={{ label: "Go to the homepage", href: "/" }}
          secondary={{ label: "Browse insights", href: "/insights" }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
