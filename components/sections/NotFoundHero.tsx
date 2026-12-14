import { Hero } from "@/components/sections/Hero";

/** "Page not found" message. The section's layout (or the root not-found page) supplies the header and footer. */
export function NotFoundHero({ partner = false }: { partner?: boolean }) {
  return (
    <Hero
      tone={partner ? "dark" : "light"}
      eyebrow="Page not found"
      heading="We could not find that page"
      body="The page may have moved, or the address may be mistyped. These links are a good place to start."
      primary={partner ? { label: "Go to the partner home", href: "/partners" } : { label: "Go to the homepage", href: "/" }}
      secondary={partner ? { label: "Contact us", href: "/partners/contact" } : { label: "Browse insights", href: "/insights" }}
    />
  );
}
