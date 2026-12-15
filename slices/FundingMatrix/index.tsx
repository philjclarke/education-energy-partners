import type { Content } from "@prismicio/client";
import type { SliceComponentProps } from "@prismicio/react";
import { FundingMatrix as FundingMatrixSection } from "@/components/sections/FundingMatrix";
import { FundingComparison } from "@/components/sections/FundingComparison";
import { heading, opt, toCta } from "@/lib/prismic-helpers";

export type FundingMatrixProps = SliceComponentProps<Content.FundingMatrixSlice>;

const FOOTNOTE = "A simplified summary. Terms vary by contract and provider, and no route suits every site.";

/**
 * Funding routes.
 * - "Default": short table, one row per route (homepage)
 * - "Detailed comparison": routes as columns, with a mark and a short explanation per criterion
 */
export default function FundingMatrix({ slice }: FundingMatrixProps) {
  let section;
  if (slice.variation === "detailed") {
    const p = slice.primary;
    section = (
      <FundingComparison
        eyebrow={opt(p.eyebrow)}
        heading={heading(p.heading)}
        body={p.body ?? ""}
        routes={p.routes.map((r) => ({ name: r.name ?? "", summary: opt(r.summary), link: toCta(r.link) }))}
        rows={p.rows.map((r) => ({
          section: opt(r.section),
          criterion: r.criterion ?? "",
          cells: [
            { mark: r.mark_1 ?? undefined, text: r.text_1 ?? "" },
            { mark: r.mark_2 ?? undefined, text: r.text_2 ?? "" },
            { mark: r.mark_3 ?? undefined, text: r.text_3 ?? "" },
          ],
        }))}
        footnote={opt(p.footnote) ?? FOOTNOTE}
      />
    );
  } else {
    const p = slice.primary;
    section = (
      <FundingMatrixSection
        eyebrow={opt(p.eyebrow)}
        heading={heading(p.heading)}
        body={p.body ?? ""}
        cta={toCta(p.cta)}
        routes={p.routes.map((r) => ({
          name: r.name ?? "",
          upfront: r.upfront ?? "",
          ownership: r.ownership ?? "",
          maintenance: r.maintenance ?? "",
          recurring: opt(r.recurring),
          term: opt(r.term),
          review: r.review ?? "",
        }))}
        footnote={opt(p.footnote) ?? FOOTNOTE}
      />
    );
  }
  return (
    <div data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
      {section}
    </div>
  );
}
