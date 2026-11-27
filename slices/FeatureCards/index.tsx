import type { Content } from "@prismicio/client";
import type { SliceComponentProps } from "@prismicio/react";
import { FeatureCards as FeatureCardsSection } from "@/components/sections/FeatureCards";
import { heading, opt, toCta } from "@/lib/prismic-helpers";

export type FeatureCardsProps = SliceComponentProps<Content.FeatureCardsSlice>;

export default function FeatureCards({ slice }: FeatureCardsProps) {
  const p = slice.primary;
  return (
    <div data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
      <FeatureCardsSection
        id={opt(p.anchor)}
        tone={p.tone ?? "paper"}
        eyebrow={opt(p.eyebrow)}
        heading={heading(p.heading)}
        intro={opt(p.intro)}
        items={p.items.map((item) => {
          const link = toCta(item.link);
          return {
            kicker: opt(item.kicker),
            title: item.title ?? "",
            body: item.body ?? "",
            link,
            illustrative: Boolean(item.illustrative),
          };
        })}
      />
    </div>
  );
}
