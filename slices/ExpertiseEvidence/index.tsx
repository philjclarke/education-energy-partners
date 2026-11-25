import type { Content } from "@prismicio/client";
import type { SliceComponentProps } from "@prismicio/react";
import { ExpertiseEvidence as ExpertiseEvidenceSection } from "@/components/sections/ExpertiseEvidence";
import { heading, opt, toCta, toHref, ukDate } from "@/lib/prismic-helpers";

export type ExpertiseEvidenceProps = SliceComponentProps<Content.ExpertiseEvidenceSlice>;

export default function ExpertiseEvidence({ slice }: ExpertiseEvidenceProps) {
  const p = slice.primary;
  return (
    <div data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
      <ExpertiseEvidenceSection
        eyebrow={opt(p.eyebrow)}
        heading={heading(p.heading)}
        body={p.body ?? ""}
        link={toCta(p.link)}
        citation={{
          publisher: p.source_publisher ?? "",
          title: p.source_title ?? "",
          url: toHref(p.source_url) ?? "#",
          published: ukDate(p.source_published),
          checked: ukDate(p.source_checked),
          appliesTo: opt(p.source_applies_to),
          summary: opt(p.source_summary),
          disclaimer: opt(p.source_disclaimer),
        }}
      />
    </div>
  );
}
