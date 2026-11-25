import type { Content } from "@prismicio/client";
import type { SliceComponentProps } from "@prismicio/react";
import { TrustPortfolio as TrustPortfolioSection } from "@/components/sections/TrustPortfolio";
import { heading, opt, toCta } from "@/lib/prismic-helpers";

export type TrustPortfolioProps = SliceComponentProps<Content.TrustPortfolioSlice>;

export default function TrustPortfolio({ slice }: TrustPortfolioProps) {
  const p = slice.primary;
  return (
    <div data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
      <TrustPortfolioSection
        eyebrow={opt(p.eyebrow)}
        heading={heading(p.heading)}
        body={p.body ?? ""}
        points={p.points.map((x) => x.point ?? "").filter(Boolean)}
        cta={toCta(p.cta)}
        trustName={opt(p.trust_name) ?? "Example academy trust"}
        sites={p.sites.map((s) => ({
          name: s.name ?? "",
          phase: s.phase ?? "",
          status: s.status ?? "",
          selected: Boolean(s.selected),
        }))}
        // Guardrail: the illustrative disclaimer can be reworded but never removed.
        note={opt(p.note) ?? "Example only. No roof, bill or consumption data has been verified for any site."}
      />
    </div>
  );
}
