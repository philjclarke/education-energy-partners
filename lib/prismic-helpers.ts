import { asLink, asText, isFilled, type LinkField, type RichTextField } from "@prismicio/client";
import type { Cta } from "@/components/sections/Hero";

/**
 * Editors enter links to this site as full URLs (Prismic web links must be absolute).
 * Strip our own origin so they render as fast client-side links.
 */
/** The site's public address. Change this (and metadataBase in app/layout.tsx) when the domain changes. */
export const SITE_URL = "https://education-energy-partners.vercel.app";

const SITE_ORIGINS = [
  "https://education-energy-partners.vercel.app",
  "https://educationenergypartners.co.uk",
  "https://www.educationenergypartners.co.uk",
];

export function toHref(field: LinkField): string | undefined {
  const url = asLink(field);
  if (!url) return undefined;
  for (const origin of SITE_ORIGINS) {
    if (url === origin) return "/";
    if (url.startsWith(origin + "/")) return url.slice(origin.length);
  }
  return url;
}

/** A link field with visible text becomes a button/link CTA, or undefined if incomplete. */
export function toCta(field: LinkField): Cta | undefined {
  const href = toHref(field);
  const label = "text" in field ? field.text : undefined;
  if (!href || !label) return undefined;
  return { href, label };
}

/** Plain-text value of a single-heading rich text field. */
export function heading(field: RichTextField): string {
  return asText(field) ?? "";
}

/** Optional text: empty strings and nulls become undefined. */
export function opt(value: string | null | undefined): string | undefined {
  return value && value.trim() ? value : undefined;
}

/** "2026-07-16" → "16 July 2026" (UK format, timezone-safe). */
export function ukDate(value: string | null | undefined): string {
  if (!value) return "";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

export { isFilled };
