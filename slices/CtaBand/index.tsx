import type { Content } from "@prismicio/client";
import type { SliceComponentProps } from "@prismicio/react";
import { CtaBand as CtaBandSection } from "@/components/sections/CtaBand";
import { heading, opt, toCta } from "@/lib/prismic-helpers";

export type CtaBandProps = SliceComponentProps<Content.CtaBandSlice>;

export default function CtaBand({ slice }: CtaBandProps) {
  const p = slice.primary;
  return (
    <div data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
      <CtaBandSection
        tone={p.tone ?? "mist"}
        eyebrow={opt(p.eyebrow)}
        heading={heading(p.heading)}
        body={p.body ?? ""}
        note={opt(p.note)}
        cta={toCta(p.cta)}
        lookupTeaser={Boolean(p.show_school_search)}
      />
    </div>
  );
}
