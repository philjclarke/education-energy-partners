"use client";

import { useId, useState } from "react";
import { Tag } from "@/components/ui/Tag";
import styles from "./EnergyFlow.module.css";

/**
 * ILLUSTRATIVE energy-flow diagram: solar → school demand → battery → grid.
 * Guardrail (spec §8): never imply outage backup. The states describe normal
 * grid-connected operation only; the footnote says so explicitly.
 */
type Flow = "solarSchool" | "solarBattery" | "batterySchool" | "gridSchool";

const STATES: { id: string; label: string; time: string; flows: Flow[]; text: string }[] = [
  {
    id: "morning",
    label: "Morning",
    time: "School opens",
    flows: ["solarSchool", "gridSchool"],
    text: "As the school opens, solar panels begin to generate. The grid supplies whatever solar cannot yet cover.",
  },
  {
    id: "midday",
    label: "Midday",
    time: "Generation peaks",
    flows: ["solarSchool", "solarBattery"],
    text: "When generation exceeds what the building needs, surplus electricity can charge a battery for later use.",
  },
  {
    id: "afternoon",
    label: "Late afternoon",
    time: "Generation falls",
    flows: ["batterySchool", "gridSchool"],
    text: "As generation falls, a battery can supply some of the school’s demand, reducing what is bought from the grid at that time.",
  },
  {
    id: "night",
    label: "Evening",
    time: "Building closed",
    flows: ["gridSchool"],
    text: "Out of hours, the building’s base load is met from the grid. Whether to charge a battery from the grid depends on the operating strategy and tariff.",
  },
];

const PATHS: Record<Flow, string> = {
  solarSchool: "M168 92 C 220 92, 230 150, 262 162",
  solarBattery: "M104 118 L 104 222",
  batterySchool: "M168 248 C 220 248, 230 190, 262 178",
  gridSchool: "M462 170 L 398 170",
};

const NODES = [
  { id: "solar", label: "Solar PV", x: 40, y: 62 },
  { id: "battery", label: "Battery", x: 40, y: 218 },
  { id: "grid", label: "Grid", x: 462, y: 142 },
] as const;

export function EnergyFlow({
  eyebrow,
  heading,
  body,
  note,
}: {
  eyebrow?: string;
  heading: string;
  body?: string;
  note?: string;
}) {
  const [index, setIndex] = useState(0);
  const state = STATES[index];
  const headingId = useId();
  const active = new Set(state.flows);
  const live = (id: string) =>
    (id === "solar" && (active.has("solarSchool") || active.has("solarBattery"))) ||
    (id === "battery" && (active.has("solarBattery") || active.has("batterySchool"))) ||
    (id === "grid" && active.has("gridSchool"));

  return (
    <section className={`section ${styles.section}`} aria-labelledby={headingId}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2 id={headingId} className="h2">
            {heading}
          </h2>
          {body && <p className="lede muted">{body}</p>}

          <div className={styles.steps} role="group" aria-label="Time of day">
            {STATES.map((s, i) => (
              <button key={s.id} type="button" aria-pressed={i === index} onClick={() => setIndex(i)} className={styles.step}>
                <span className={styles.stepLabel}>{s.label}</span>
                <span className={styles.stepTime}>{s.time}</span>
              </button>
            ))}
          </div>
          <p className={styles.state} aria-live="polite">
            <strong>{state.label}.</strong> {state.text}
          </p>
        </div>

        <figure className={styles.figure}>
          <div className={styles.figHead}>
            <figcaption className={styles.caption}>Energy flows: {state.label.toLowerCase()}</figcaption>
            <Tag kind="illustrative">Illustrative</Tag>
          </div>
          <svg viewBox="0 0 600 320" className={styles.svg} aria-hidden="true">
            {(Object.keys(PATHS) as Flow[]).map((f) => (
              <g key={f} className={active.has(f) ? styles.on : styles.off}>
                <path d={PATHS[f]} className={styles.track} />
                <path d={PATHS[f]} className={styles.flow} />
              </g>
            ))}
            {NODES.map((n) => (
              <g key={n.id} className={live(n.id) ? styles.nodeOn : styles.node}>
                <rect x={n.x} y={n.y} width="128" height="56" rx="4" />
                <text x={n.x + 64} y={n.y + 33}>
                  {n.label}
                </text>
              </g>
            ))}
            <g className={styles.school}>
              <rect x="262" y="120" width="136" height="100" rx="4" />
              <path d="M262 150 H398" className={styles.schoolLine} />
              <text x="330" y="141" className={styles.schoolKicker}>
                DEMAND
              </text>
              <text x="330" y="186">
                School
              </text>
            </g>
          </svg>
          {note && <p className={styles.note}>{note}</p>}
        </figure>
      </div>
    </section>
  );
}
