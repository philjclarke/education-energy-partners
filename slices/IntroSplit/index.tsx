import type { Content } from "@prismicio/client";
import type { SliceComponentProps } from "@prismicio/react";
import { IntroSplit as IntroSplitSection } from "@/components/sections/IntroSplit";
import { heading, opt } from "@/lib/prismic-helpers";

export type IntroSplitProps = SliceComponentProps<Content.IntroSplitSlice>;

export default function IntroSplit({ slice }: IntroSplitProps) {
  const p = slice.primary;
  return (
    <div data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
      <IntroSplitSection
        id={opt(p.anchor)}
        eyebrow={opt(p.eyebrow)}
        lead={{ heading: heading(p.lead_heading), body: p.lead_body ?? "" }}
        support={{ heading: p.support_heading ?? "", body: p.support_body ?? "" }}
      />
    </div>
  );
}
