import type { Content } from "@prismicio/client";
import type { SliceComponentProps } from "@prismicio/react";
import { EnergyFlow as EnergyFlowSection } from "@/components/sections/EnergyFlow";
import { heading, opt } from "@/lib/prismic-helpers";

export type EnergyFlowProps = SliceComponentProps<Content.EnergyFlowSlice>;

const DEFAULT_NOTE =
  "Illustrative only. Most conventional battery systems do not provide power during an outage without additional backup and islanding capability.";

export default function EnergyFlow({ slice }: EnergyFlowProps) {
  const p = slice.primary;
  return (
    <div data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
      <EnergyFlowSection
        eyebrow={opt(p.eyebrow)}
        heading={heading(p.heading) || "How energy flows"}
        body={opt(p.body)}
        note={opt(p.note) ?? DEFAULT_NOTE}
      />
    </div>
  );
}
