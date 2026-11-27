import type { Content } from "@prismicio/client";
import type { SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";
import { Hero as HeroSection } from "@/components/sections/Hero";
import { EnergyDayChart } from "@/components/sections/EnergyDayChart";
import { PartnerModel } from "@/components/sections/PartnerModel";
import { Tag } from "@/components/ui/Tag";
import { heading, isFilled, opt, toCta } from "@/lib/prismic-helpers";
import type { SliceContext } from "@/lib/pages";

export type HeroProps = SliceComponentProps<Content.HeroSlice, SliceContext>;

/**
 * Page hero.
 * - "Default": photo (+ optional illustrative chart)
 * - "Partner diagram": dark, with the partnership model
 * - "Text only": no media; dark automatically on partner pages
 */
export default function Hero({ slice, context }: HeroProps) {
  const p = slice.primary;
  const shared = {
    eyebrow: opt(p.eyebrow),
    heading: heading(p.heading),
    body: p.body ?? "",
    primary: toCta(p.primary_link),
    secondary: toCta(p.secondary_link),
    qualifier: opt(p.qualifier),
  };

  let hero;
  if (slice.variation === "partnerDiagram") {
    hero = (
      <HeroSection
        tone="dark"
        {...shared}
        aside={
          <PartnerModel
            customer={slice.primary.customer ?? ""}
            eep={slice.primary.eep_role ?? ""}
            partners={slice.primary.partners.map((x) => ({ name: x.name ?? "", role: x.role ?? "" }))}
            note={slice.primary.model_note ?? ""}
          />
        }
      />
    );
  } else if (slice.variation === "textOnly") {
    const badge = opt(slice.primary.badge);
    hero = (
      <HeroSection
        tone={context?.section === "partner" ? "dark" : "light"}
        {...shared}
        badge={badge ? <Tag kind="policy">{badge}</Tag> : undefined}
      />
    );
  } else {
    hero = (
      <HeroSection
        tone={context?.section === "partner" ? "dark" : "light"}
        {...shared}
        photoBrief={opt(slice.primary.photo_brief) ?? "Photograph to be added"}
        image={
          isFilled.image(slice.primary.photo) ? (
            <PrismicNextImage field={slice.primary.photo} fill sizes="(max-width: 900px) 100vw, 50vw" priority />
          ) : undefined
        }
        overlay={slice.primary.show_energy_chart ? <EnergyDayChart /> : undefined}
      />
    );
  }

  return (
    <div data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
      {hero}
    </div>
  );
}
