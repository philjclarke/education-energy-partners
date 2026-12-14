"use client";

import { useEffect, useRef, useState } from "react";
import type { AssessmentState } from "@/lib/assessment/types";
import { selectedSites } from "@/lib/assessment/report";
import styles from "./ReportProgress.module.css";

type Stage = { label: string; detail: string; ms: number };

/**
 * The stages shown while a report is prepared. Each one names something the report genuinely covers
 * (see lib/assessment/report.ts), so nothing here claims work that is not done.
 * The real calculation is instant: the timings pace the walkthrough. When EdCo's Spirit API is connected,
 * these can be tied to real requests instead.
 */
function stagesFor(s: AssessmentState): Stage[] {
  const org = s.org?.name ?? "your organisation";
  const sites = selectedSites(s).length;
  const register = s.org?.source === "register";
  return [
    {
      label: "Checking your organisation",
      detail: register
        ? `Matching ${org} against the ${s.source?.sample ? "sample " : ""}schools register`
        : `Recording the details you entered for ${org}`,
      ms: 1300,
    },
    {
      label: "Reviewing your energy baseline",
      detail: s.spendRange || s.spendExact ? "Reading your electricity spend and billing period" : "Noting the spend information still to confirm",
      ms: 1400,
    },
    { label: "Assessing your current systems", detail: "Solar PV, battery storage and energy monitoring", ms: 1300 },
    {
      label: "Mapping opportunities",
      detail:
        sites > 1
          ? `Matching technologies to your objectives across ${sites} ${s.orgType === "college" ? "campuses" : "academies"}`
          : "Matching technologies to your objectives",
      ms: 1600,
    },
    { label: "Comparing funding routes", detail: "Power purchase agreement, lease or finance, and outright purchase", ms: 1400 },
    { label: "Preparing your report", detail: "Writing up next steps and the questions to confirm", ms: 1100 },
  ];
}

/**
 * Modal shown after "Create My Report". Bars fill one after another; the last one waits at 90%
 * until the server has accepted the assessment (`ready`), then `onComplete` runs once.
 */
export function ReportProgress({ state, ready, onComplete }: { state: AssessmentState; ready: boolean; onComplete: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [stages] = useState(() => stagesFor(state));
  const [elapsed, setElapsed] = useState(0);
  const completed = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    headingRef.current?.focus();
    // People who ask for less motion get a much shorter walkthrough.
    const speed = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 4 : 1;
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      setElapsed((now - start) * speed);
      frame = requestAnimationFrame(tick);
    });
    return () => {
      cancelAnimationFrame(frame);
      if (dialog?.open) dialog.close();
    };
  }, []);

  let offset = 0;
  const progress = stages.map((st, i) => {
    let p = Math.min(1, Math.max(0, (elapsed - offset) / st.ms));
    offset += st.ms;
    if (i === stages.length - 1 && !ready) p = Math.min(p, 0.9);
    return p;
  });
  const finished = progress.every((p) => p >= 1);
  const currentIndex = Math.max(0, progress.findIndex((p) => p < 1));
  const current = finished ? stages.length - 1 : currentIndex;

  useEffect(() => {
    if (finished && !completed.current) {
      completed.current = true;
      onComplete();
    }
  }, [finished, onComplete]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="report-progress-title"
      aria-describedby="report-progress-intro"
      onCancel={(e) => e.preventDefault()}
    >
      <h2 id="report-progress-title" ref={headingRef} tabIndex={-1} className={styles.title}>
        Building your Energy Opportunity Report
      </h2>
      <p id="report-progress-intro" className={styles.intro}>
        This takes a few seconds. Please keep this page open.
      </p>

      <ol className={styles.stages}>
        {stages.map((st, i) => {
          const p = progress[i];
          const state = p >= 1 ? "done" : i === current ? "active" : "waiting";
          return (
            <li key={st.label} className={styles.stage} data-state={state}>
              <div className={styles.row}>
                <span className={styles.label}>{st.label}</span>
                <span className={styles.status}>
                  {state === "done" ? (
                    <>
                      <svg viewBox="0 0 16 16" aria-hidden="true" className={styles.tick}>
                        <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" />
                      </svg>
                      Done
                    </>
                  ) : state === "active" ? (
                    `${Math.round(p * 100)}%`
                  ) : (
                    "Waiting"
                  )}
                </span>
              </div>
              <p className={styles.detail}>{st.detail}</p>
              <div
                className={styles.track}
                role="progressbar"
                aria-label={st.label}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(p * 100)}
              >
                <span className={styles.bar} style={{ transform: `scaleX(${p})` }} />
              </div>
            </li>
          );
        })}
      </ol>

      <p className="visually-hidden" aria-live="polite">
        {finished ? "Your report is ready." : `Step ${current + 1} of ${stages.length}: ${stages[current].label}`}
      </p>
    </dialog>
  );
}
