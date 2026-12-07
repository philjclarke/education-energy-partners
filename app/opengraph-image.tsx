import { ImageResponse } from "next/og";

/**
 * The picture shown when a link to the site is shared (LinkedIn, email, messaging apps).
 * Colours repeat the brand tokens in app/globals.css, which cannot be read here: keep them in step.
 */
export const alt = "Education Energy Partners: solar, storage and energy management for schools, trusts and colleges";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const NAVY = "#10243b";
const SIGNAL = "#5ccb9f";
const PAPER = "#f6f8f6";
const SLATE = "#a9b8c4";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: NAVY,
          color: PAPER,
          fontFamily: "sans-serif",
        }}
      >
        <svg viewBox="0 0 123.988 41.22" width={271} height={90}>
          <path fill={SIGNAL} d="M0,41.22V0h40.8v8.4H10.74v7.74h27.12v8.22H10.74v8.46h30.48l-8.307,8.4H0Z" />
          <path fill={PAPER} d="M40.539,41.22V0h40.801l-8.315,8.4h-21.746v7.74h27.121v8.22h-27.121v8.46h30.481v8.4H40.539Z" />
          <path
            fill={PAPER}
            d="M82.618,41.22V8.34h-8.288S82.618,0,82.618,0h28.051q4.199,0,7.169,1.71t4.561,4.74,1.589,7.11q0,4.2-1.65,7.26-1.65,3.06-4.68,4.77-3.03,1.71-7.23,1.71h-17.07v13.92H82.618ZM93.358,19.02h14.55q2.521,0,3.84-1.41,1.319-1.409,1.32-3.93,0-1.8-.57-2.94-.57-1.139-1.71-1.77-1.14-.63-2.88-.63h-14.55V19.02Z"
          />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", width: 200, height: 10, background: SIGNAL, marginBottom: 36 }} />
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -1.5 }}>
            Education Energy Partners
          </div>
          <div style={{ display: "flex", marginTop: 24, fontSize: 34, lineHeight: 1.3, color: SLATE, maxWidth: 900 }}>
            Solar, battery storage and intelligent energy management for schools, trusts and colleges
          </div>
        </div>
      </div>
    ),
    size,
  );
}
