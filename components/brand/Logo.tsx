/**
 * EEP logo, from the owner's artwork (_reference/_brand/eep-logo.svg).
 * Every header, footer and report uses this file.
 *
 * Tones:
 * - dark (light backgrounds): green first E, navy EP, as drawn
 * - light (navy backgrounds): signal-green first E, paper EP, for contrast
 */
import styles from "./Logo.module.css";

type Tone = "dark" | "light";

const tones: Record<Tone, { first: string; rest: string }> = {
  dark: { first: "var(--logo-green)", rest: "var(--navy)" },
  light: { first: "var(--signal)", rest: "var(--paper)" },
};

export function Monogram({
  tone = "dark",
  className,
  title,
}: {
  tone?: Tone;
  className?: string;
  title?: string;
}) {
  const c = tones[tone];
  return (
    <svg
      viewBox="0 0 123.988 41.22"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      <path
        style={{ fill: c.first }}
        d="M0,41.22V0h40.8v8.4H10.74v7.74h27.12v8.22H10.74v8.46h30.48l-8.307,8.4H0Z"
      />
      <g style={{ fill: c.rest }}>
        <path d="M40.539,41.22V0h40.801l-8.315,8.4h-21.746v7.74h27.121v8.22h-27.121v8.46h30.481v8.4H40.539Z" />
        <path d="M82.618,41.22V8.34h-8.288S82.618,0,82.618,0h28.051q4.199,0,7.169,1.71t4.561,4.74,1.589,7.11q0,4.2-1.65,7.26-1.65,3.06-4.68,4.77-3.03,1.71-7.23,1.71h-17.07v13.92H82.618ZM93.358,19.02h14.55q2.521,0,3.84-1.41,1.319-1.409,1.32-3.93,0-1.8-.57-2.94-.57-1.139-1.71-1.77-1.14-.63-2.88-.63h-14.55V19.02Z" />
      </g>
    </svg>
  );
}

export function Logo({
  tone = "dark",
  size = "md",
}: {
  tone?: Tone;
  size?: "md" | "lg";
}) {
  return (
    <span className={`${styles.logo} ${styles[size]}`} data-tone={tone}>
      <Monogram tone={tone} className={styles.mark} />
      <span className={styles.divider} aria-hidden="true" />
      <span className={styles.wordmark}>Education Energy Partners</span>
    </span>
  );
}
