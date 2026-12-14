"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import { requestCall } from "@/app/actions/assessment";
import { buildReport } from "@/lib/assessment/report";
import { resetAssessment, updateAssessment, useAssessment, useHydrated } from "@/lib/assessment/store";
import { ORG_TYPES, REPORT_VERSION } from "@/lib/assessment/types";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { Monogram } from "@/components/brand/Logo";
import { formatDate, SourceNote } from "./Assessment";
import f from "@/components/forms/ContactForm.module.css";
import styles from "./Report.module.css";

/**
 * The Energy Opportunity Report, built in the browser from the saved answers.
 * "Download PDF" uses the browser's print-to-PDF with a dedicated print layout,
 * so the file is paginated and readable by screen readers.
 */
export function Report() {
  const s = useAssessment();
  const hydrated = useHydrated();
  const [note, setNote] = useState("");
  const [callError, setCallError] = useState("");
  const [pending, startTransition] = useTransition();
  const started = useRef(0);
  const doneRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    started.current = Date.now();
  }, []);

  useEffect(() => {
    if (s.callRequested) doneRef.current?.focus();
  }, [s.callRequested]);

  if (!hydrated) {
    return (
      <section className="section on-white">
        <div className={`container ${styles.page}`}>
          <p className="muted">Loading your report…</p>
        </div>
      </section>
    );
  }

  if (!s.ref || !s.org) {
    return (
      <section className="section on-white">
        <div className={`container ${styles.page} ${styles.empty}`}>
          <p className="eyebrow">Energy Opportunity Report</p>
          <h1 className="h2">There is no report in this browser tab yet</h1>
          <p className="lede muted">
            Reports are created at the end of the assessment and kept in your browser tab only. If you closed the tab,
            please complete the assessment again.
          </p>
          <div>
            <Button href="/energy-assessment" arrow>
              Start the Assessment
            </Button>
          </div>
        </div>
      </section>
    );
  }

  const report = buildReport(s);
  const typeLabel = ORG_TYPES.find((o) => o.value === s.orgType)?.label ?? "";
  const sample = Boolean(s.source?.sample && s.org.source === "register");

  const call = () => {
    setCallError("");
    startTransition(async () => {
      let result;
      try {
        result = await requestCall(
          { ref: s.ref, name: s.name, email: s.email, phone: s.phone, organisation: s.org?.name ?? "", note },
          { website: "", started: started.current },
        );
      } catch {
        result = { ok: false, message: "Sorry, something went wrong. Please try again." };
      }
      if (result.ok) updateAssessment({ callRequested: true });
      else setCallError(result.message ?? "Sorry, we could not send your request.");
    });
  };

  return (
    <article className={`section on-white ${styles.report}`}>
      <div className={`container ${styles.page}`}>
        <header className={styles.head}>
          <div className={styles.printBrand} aria-hidden="true">
            <Monogram />
            <span>Education Energy Partners</span>
          </div>
          <p className="eyebrow">Energy Opportunity Report</p>
          <h1 className={`display ${styles.title}`}>{s.org.name}</h1>
          <dl className={styles.meta}>
            <div>
              <dt>Organisation type</dt>
              <dd>{typeLabel}</dd>
            </div>
            <div>
              <dt>Report date</dt>
              <dd>{formatDate(s.createdAt)}</dd>
            </div>
            <div>
              <dt>Reference</dt>
              <dd>{s.ref}</dd>
            </div>
            <div>
              <dt>Prepared for</dt>
              <dd>{s.name}</dd>
            </div>
          </dl>
          <p className={styles.caveat}>
            This report identifies areas to explore. It is not a binding quote, a verified savings forecast or an
            eligibility decision.
          </p>
          {sample && (
            <p className={styles.sample}>
              <Tag kind="illustrative">Sample data</Tag>
              <span>
                Prototype: this organisation comes from invented sample records, not the live schools register.
              </span>
            </p>
          )}
        </header>

        <div className={`${styles.actions} no-print`}>
          <button type="button" className={f.submit} onClick={() => window.print()}>
            Download PDF
          </button>
          <a href="#request-a-call" className={styles.jump}>
            Request a Call
          </a>
          {/* Back to step 1 with every answer kept; the wizard otherwise reopens on the last step. */}
          <Link href="/energy-assessment" className={styles.jump} onClick={() => updateAssessment({ step: 0 })}>
            Change my answers
          </Link>
          <p className={styles.hint}>To save a PDF, choose “Save as PDF” in the print window that opens.</p>
        </div>

        <section className={styles.block} aria-labelledby="r-profile">
          <h2 id="r-profile" className="h2">
            Your profile
          </h2>
          <div className={styles.two}>
            <div className={styles.panel}>
              <h3 className={styles.panelTitle}>From the register</h3>
              {report.known.length > 0 ? (
                <>
                  <Facts rows={report.known} />
                  {s.source && <SourceNote source={s.source} />}
                </>
              ) : (
                <p className="muted">Nothing was taken from a register. You entered your organisation yourself.</p>
              )}
            </div>
            <div className={styles.panel}>
              <h3 className={styles.panelTitle}>What you told us</h3>
              <Facts rows={report.supplied} />
              <p className={styles.small}>Supplied by you and not verified.</p>
            </div>
          </div>

          {s.orgType !== "school" && report.sites.length > 0 && (
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <caption>
                  {report.sites.length} {report.sites.length === 1 ? "site" : "sites"} included in this report
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Site</th>
                    <th scope="col">Details</th>
                    <th scope="col">Source</th>
                  </tr>
                </thead>
                <tbody>
                  {report.sites.map((site) => (
                    <tr key={site.id}>
                      <th scope="row">{site.name}</th>
                      <td>{[site.phase, site.town, site.urn && `URN ${site.urn}`].filter(Boolean).join(" · ") || "Not supplied"}</td>
                      <td>{site.source === "register" ? "Register" : "Entered by you"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className={styles.small}>No roof, bill or consumption data has been verified for any site.</p>
            </div>
          )}

          {report.objectives.length > 0 && (
            <div>
              <h3 className={styles.panelTitle}>Your priorities</h3>
              <ul className={styles.chips}>
                {report.objectives.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <section className={styles.block} aria-labelledby="r-opps">
          <h2 id="r-opps" className="h2">
            Areas to explore
          </h2>
          <p className="muted">
            Based on your answers only. Each one needs site information before anyone can say whether it is suitable.
          </p>
          <ul className={styles.cards}>
            {report.opportunities.map((o) => (
              <li key={o.technology} className={styles.cardItem}>
                <p className={`${styles.status} ${styles[STATUS_CLASS[o.status]]}`}>{o.status}</p>
                <h3 className="h3">{o.technology}</h3>
                <p>{o.summary}</p>
                <ul className={styles.points}>
                  {o.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <Link href={o.href} className={`${styles.more} no-print`}>
                  More about {o.technology.toLowerCase().replace("solar pv", "solar PV")}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.block} aria-labelledby="r-funding">
          <h2 id="r-funding" className="h2">
            Funding routes to compare
          </h2>
          <ul className={styles.routes}>
            {report.funding.map((r) => (
              <li key={r.name} className={styles.route}>
                <h3 className="h3">{r.name}</h3>
                <p>{r.summary}</p>
                <p className={styles.small}>
                  <strong>Review:</strong> {r.check}
                </p>
                {r.highlight && <p className={styles.highlight}>{r.highlight}</p>}
              </li>
            ))}
          </ul>
          <ul className={styles.points}>
            {report.fundingCaveats.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>

        <section className={styles.block} aria-labelledby="r-next">
          <h2 id="r-next" className="h2">
            Suggested next steps
          </h2>
          <ol className={styles.steps}>
            {report.nextSteps.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ol>
        </section>

        <section className={`${styles.block} ${styles.call} no-print`} id="request-a-call" aria-labelledby="r-call">
          <h2 id="r-call" className="h2">
            Request a call
          </h2>
          {s.callRequested ? (
            <p ref={doneRef} tabIndex={-1} className={f.success} role="status">
              <span className={f.tick} aria-hidden="true" />
              <span>Thank you. We have your request and will be in touch using the details you gave us.</span>
            </p>
          ) : (
            <>
              <p>
                Talk your report through with EEP. We will contact {s.name} at {s.email}
                {s.phone ? ` or ${s.phone}` : ""}.
              </p>
              <div className={f.field}>
                <label htmlFor="call-note" className={f.label}>
                  Best time to call, or anything we should know <span className={f.optional}>(optional)</span>
                </label>
                <input id="call-note" className={f.input} value={note} maxLength={500} onChange={(e) => setNote(e.target.value)} />
              </div>
              {callError && (
                <p className={f.error} role="alert">
                  {callError}
                </p>
              )}
              <div>
                <button type="button" className={f.submit} onClick={call} disabled={pending}>
                  {pending ? "Sending…" : "Request a Call"}
                </button>
              </div>
            </>
          )}
        </section>

        <footer className={styles.foot}>
          <h2 className={styles.panelTitle}>About this report</h2>
          <ul className={styles.points}>
            {report.assumptions.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
          <p className={styles.small}>
            {REPORT_VERSION} · Reference {s.ref} · Created {formatDate(s.createdAt)}
            {s.source && s.org.source === "register" ? ` · Register source: ${s.source.name}, snapshot ${formatDate(s.source.snapshot)}` : ""}
          </p>
          <p className={styles.small}>
            Education Energy Partners coordinates the education relationship. Funding, technical, contractual and
            installation obligations remain with the relevant contracted parties. This report is general guidance, not
            financial, legal or technical advice.
          </p>
          <button type="button" className={`${styles.clear} no-print`} onClick={() => resetAssessment()}>
            Clear this report from my browser
          </button>
        </footer>
      </div>
    </article>
  );
}

const STATUS_CLASS = {
  "Worth exploring": "explore",
  "Already in place": "inPlace",
  "To confirm": "confirm",
} as const;

function Facts({ rows }: { rows: [string, string][] }) {
  return (
    <dl className={styles.facts}>
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
