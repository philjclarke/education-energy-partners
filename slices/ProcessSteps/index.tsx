import type { Content } from "@prismicio/client";
import type { SliceComponentProps } from "@prismicio/react";
import { ProcessSteps as ProcessStepsSection } from "@/components/sections/ProcessSteps";
import { heading, opt, toCta } from "@/lib/prismic-helpers";

export type ProcessStepsProps = SliceComponentProps<Content.ProcessStepsSlice>;

export default function ProcessSteps({ slice }: ProcessStepsProps) {
  const p = slice.primary;
  return (
    <div data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
      <ProcessStepsSection
        tone={p.tone ?? "white"}
        eyebrow={opt(p.eyebrow)}
        heading={heading(p.heading)}
        intro={opt(p.intro)}
        cta={toCta(p.cta)}
        steps={p.steps.map((s) => ({ title: s.title ?? "", body: s.body ?? "" }))}
      />
    </div>
  );
}
