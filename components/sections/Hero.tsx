import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import styles from "./Hero.module.css";

export type Cta = { label: string; href: string };

/**
 * Page hero. Light (education) or dark (partner) treatment.
 * `aside` replaces the photo with something else (e.g. the partner model diagram);
 * `overlay` floats over the bottom of the photo (e.g. the illustrative chart).
 */
export function Hero({
  tone = "light",
  eyebrow,
  heading,
  body,
  primary,
  secondary,
  qualifier,
  photoBrief,
  image,
  overlay,
  aside,
  badge,
  mediaDesktopOnly = false,
}: {
  tone?: "light" | "dark";
  eyebrow?: string;
  heading: string;
  body: string;
  primary?: Cta;
  secondary?: Cta;
  qualifier?: string;
  photoBrief?: string;
  /** A real photograph (e.g. <PrismicNextImage>). Replaces the placeholder. */
  image?: ReactNode;
  overlay?: ReactNode;
  aside?: ReactNode;
  /** Small status chip above the heading, e.g. "Policy checked: 22 November 2026". */
  badge?: ReactNode;
  /** Hide the photo on phones and small tablets, where it would push the content down. */
  mediaDesktopOnly?: boolean;
}) {
  const dark = tone === "dark";
  const hasMedia = Boolean(aside || image || photoBrief);
  return (
    <section
      className={`${styles.hero} ${dark ? "on-navy" : ""} ${hasMedia ? "" : styles.textOnly}`}
      aria-labelledby="hero-heading"
    >
      <div className={`container ${hasMedia ? styles.grid : ""}`}>
        <div className={styles.copy}>
          {badge}
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 id="hero-heading" className={`display ${heading.length > 44 ? styles.long : ""}`}>
            {heading}
          </h1>
          <p className={`lede ${dark ? "muted" : ""}`}>{body}</p>
          <div className={styles.ctas}>
            {primary && (
              <Button
                href={primary.href}
                variant={dark ? "signal" : "primary"}
                arrow
              >
                {primary.label}
              </Button>
            )}
            {secondary && (
              <Button
                href={secondary.href}
                variant={dark ? "ghost-light" : "secondary"}
              >
                {secondary.label}
              </Button>
            )}
          </div>
          {qualifier && <p className={styles.qualifier}>{qualifier}</p>}
        </div>

        {hasMedia && (
          <div className={`${styles.media} ${mediaDesktopOnly ? styles.desktopOnly : ""}`}>
            {aside ??
              (image ? (
                <div className={styles.photo + " " + styles.realPhoto}>
                  {image}
                  {overlay && <div className={styles.overlay}>{overlay}</div>}
                </div>
              ) : (
                photoBrief && (
                  <PhotoPlaceholder
                    brief={photoBrief}
                    tone={dark ? "dark" : "light"}
                    className={styles.photo}
                  >
                    {overlay && <div className={styles.overlay}>{overlay}</div>}
                  </PhotoPlaceholder>
                )
              ))}
          </div>
        )}
      </div>
    </section>
  );
}
