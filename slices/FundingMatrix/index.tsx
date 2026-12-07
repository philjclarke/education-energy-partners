import type { Content } from "@prismicio/client";
import type { SliceComponentProps } from "@prismicio/react";
import { FundingMatrix as FundingMatrixSection } from "@/components/sections/FundingMatrix";
import { heading, opt, toCta } from "@/lib/prismic-helpers";

export type FundingMatrixProps = SliceComponentProps<Content.FundingMatrixSlice>;

export default function FundingMatrix({ slice }: FundingMatrixProps) {
  const p = slice.primary;
  return (
    <div data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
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
        footnote={
          opt(p.footnote) ??
          "A simplified summary. Terms vary by contract and provider, and no route suits every site."
        }
      />
    </div>
  );
}
