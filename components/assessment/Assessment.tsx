"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState, useTransition, type FormEvent, type ReactNode } from "react";
import { submitAssessment } from "@/app/actions/assessment";
import { updateAssessment, useAssessment, useHydrated } from "@/lib/assessment/store";
import {
  BILLING_PERIODS,
  EMPTY_STATE,
  OBJECTIVES,
  ORG_TYPES,
  SPEND_RANGES,
  stepsFor,
  SYSTEM_LABELS,
  type AssessmentState,
  type DirectoryMatch,
  type DirectoryResponse,
  type OrgType,
  type Site,
  type YesNoUnsure,
} from "@/lib/assessment/types";
import { Tag } from "@/components/ui/Tag";
import { ReportProgress } from "./ReportProgress";
import f from "@/components/forms/ContactForm.module.css";
import styles from "./Assessment.module.css";

type Errors = Record<string, string>;
const NO_ERRORS: Errors = {};
const MONEY = /^£?\s?\d[\d,]*(\.\d{1,2})?$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

/**
 * The Energy Opportunity Assessment: a short, step-by-step form that ends in a report.
 * Answers are saved in this browser tab only (see lib/assessment/store.ts).
 */
export function Assessment() {
  const s = useAssessment();
  const hydrated = useHydrated();
  const router = useRouter();
  const uid = useId();
  // Errors belong to the answers they were checked against: they clear as soon as an answer changes.
  const [problem, setProblem] = useState<{ at: AssessmentState; errors: Errors; message: string } | null>(null);
  const errors = problem?.at === s ? problem.errors : NO_ERRORS;
  const serverError = problem?.at === s ? problem.message : "";
  const setErrors = (e: Errors) => setProblem(Object.keys(e).length ? { at: s, errors: e, message: "" } : null);
  const setServerError = (message: string, e: Errors = {}) => setProblem(message ? { at: s, errors: e, message } : null);
  const [pending, startTransition] = useTransition();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const started = useRef(0);
  const trapRef = useRef<HTMLInputElement>(null);
  const [analysis, setAnalysis] = useState<{ state: AssessmentState; ready: boolean } | null>(null);
  // Next keeps this page's state when the visitor moves to the report. Drop the progress panel as the page is
  // hidden, so coming back (e.g. "Start the Assessment") shows the form, not a replay of the panel.
  useEffect(() => () => setAnalysis(null), []);

  const steps = stepsFor(s.orgType);
  const step = Math.min(s.step, steps.length - 1);
  const current = steps[step];
  const last = step === steps.length - 1;

  useEffect(() => {
    started.current = Date.now();
  }, []);

  // Move focus to the new step's heading so keyboard and screen-reader users land in the right place.
  useEffect(() => {
    if (moved.current) {
      moved.current = false;
      headingRef.current?.focus();
    }
  }, [step]);

  useEffect(() => {
    if (Object.keys(errors).length || serverError) summaryRef.current?.focus();
  }, [errors, serverError]);

  const go = (n: number) => {
    moved.current = true;
    setProblem(null);
    updateAssessment({ step: n });
    window.scrollTo({ top: 0 });
  };

  const validate = (): Errors => {
    const e: Errors = {};
    if (current === "Organisation") {
      if (!s.orgType) e.orgType = "Choose the type of organisation";
      else if (!s.org?.name.trim()) e.org = s.orgType === "college" ? "Enter the name of your college" : "Find your organisation or enter it manually";
    }
    if (current === "Academies" && s.selected.length === 0) e.sites = "Choose at least one academy to include";
    if (current === "Energy baseline") {
      if (s.spendExact.trim() && !MONEY.test(s.spendExact.trim())) e.spendExact = "Enter the spend as a number, like 85,000";
      if (s.spendScope === "sites") {
        for (const [id, v] of Object.entries(s.siteSpend)) {
          if (v.trim() && !MONEY.test(v.trim())) e[`spend-${id}`] = "Enter each spend as a number, like 85,000";
        }
      }
    }
    if (current === "Current systems") {
      if (!s.solar) e.solar = "Tell us whether solar panels are installed";
      if (!s.battery) e.battery = "Tell us whether battery storage is installed";
      if (!s.monitoring) e.monitoring = "Tell us whether energy monitoring is in place";
    }
    if (current === "Objectives" && s.objectives.length === 0) e.objectives = "Choose at least one objective";
    if (current === "Contact") {
      if (!s.name.trim()) e.name = "Enter your name";
      if (!s.email.trim()) e.email = "Enter an email address";
      else if (!EMAIL.test(s.email.trim())) e.email = "Enter an email address in the correct format, like name@school.org.uk";
    }
    return e;
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }
    if (!last) {
      go(step + 1);
      return;
    }
    setProblem(null);
    // The progress modal runs alongside the real submission and moves on to the report when both are finished.
    setAnalysis({ state: s, ready: false });
    startTransition(async () => {
      let result;
      try {
        result = await submitAssessment(s, { website: trapRef.current?.value ?? "", started: started.current });
      } catch {
        result = { ok: false as const, message: "Sorry, something went wrong. Your answers are still here. Please try again." };
      }
      if (result.ok) {
        updateAssessment({ ref: result.ref, createdAt: result.createdAt, callRequested: false });
        setAnalysis((a) => (a ? { ...a, ready: true } : a));
      } else {
        setAnalysis(null);
        setServerError(result.message, result.errors);
      }
    });
  };

  const openReport = useCallback(() => router.push("/energy-assessment/report"), [router]);

  const id = (name: string) => `${uid}-${name}`;
  const ctx: StepProps = { s, errors, id };

  return (
    <section className={`section on-white ${styles.wrap}`} aria-label="Energy Opportunity Assessment">
      <div className={`container ${styles.narrow}`}>
        <ol className={styles.progress} aria-label="Assessment steps">
          {[...steps, "Report"].map((name, i) => (
            <li
              key={name}
              className={`${styles.pip} ${i < step ? styles.done : ""} ${i === step ? styles.now : ""}`}
              aria-current={i === step ? "step" : undefined}
            >
              <span className={styles.pipNum} aria-hidden="true">
                {i + 1}
              </span>
              <span className={styles.pipName}>
                <span className="visually-hidden">
                  {i < step ? "Completed: " : i === step ? "Current: " : ""}
                </span>
                {name}
              </span>
            </li>
          ))}
        </ol>

        {hydrated && s.ref && (
          <p className={styles.note}>
            You have already created a report. <Link href="/energy-assessment/report">View your report</Link>, or change
            your answers below and create a new one.
          </p>
        )}

        <form onSubmit={onSubmit} noValidate className={styles.card}>
          <header className={styles.stepHead}>
            <p className="eyebrow">
              Step {step + 1} of {steps.length + 1}
            </p>
            <h2 ref={headingRef} tabIndex={-1} className={`h2 ${styles.stepTitle}`}>
              {TITLES[current]}
            </h2>
            <p className="muted">{INTROS[current]}</p>
          </header>

          {(Object.keys(errors).length > 0 || serverError) && (
            <div ref={summaryRef} tabIndex={-1} className={f.summary} role="alert" aria-labelledby={id("summary")}>
              <p id={id("summary")} className={f.summaryTitle}>
                {serverError || "There is a problem"}
              </p>
              {Object.keys(errors).length > 0 && (
                <ul>
                  {Object.entries(errors).map(([name, msg]) => (
                    <li key={name}>
                      <a href={`#${id(name)}`}>{msg}</a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          <div className={styles.fields}>
            {current === "Organisation" && <OrganisationStep {...ctx} />}
            {(current === "Academies" || current === "Campuses") && <PortfolioStep {...ctx} />}
            {current === "Energy baseline" && <BaselineStep {...ctx} />}
            {current === "Current systems" && <SystemsStep {...ctx} />}
            {current === "Objectives" && <ObjectivesStep {...ctx} />}
            {current === "Contact" && <ContactStep {...ctx} />}
          </div>

          {/* Bot trap: hidden from people and assistive technology */}
          <div className={f.trap} aria-hidden="true">
            <label>
              Website <input ref={trapRef} name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <div className={styles.nav}>
            <button type="submit" className={f.submit} disabled={pending}>
              {last ? (pending ? "Preparing your report…" : "Create My Report") : "Continue"}
            </button>
            {step > 0 && (
              <button type="button" className={styles.back} onClick={() => go(step - 1)} disabled={pending}>
                Back
              </button>
            )}
            <button
              type="button"
              className={styles.reset}
              onClick={() => {
                // Keep the organisation (and chosen academies or campuses); clear every other answer and any report.
                // "Change" on step 1 picks a different organisation; the report page can wipe everything.
                const { orgType, org, source, sites, selected } = s;
                updateAssessment({ ...EMPTY_STATE, orgType, org, source, sites, selected });
                setProblem(null);
                window.scrollTo({ top: 0 });
              }}
            >
              Clear my answers
            </button>
          </div>
        </form>

        <p className={styles.small}>
          Your answers are kept in this browser tab only until you create your report, and are cleared when you close
          it. The report identifies areas to explore. It is not a binding quote or verified savings forecast.
        </p>

        {analysis && <ReportProgress state={analysis.state} ready={analysis.ready} onComplete={openReport} />}
      </div>
    </section>
  );
}

const TITLES: Record<string, string> = {
  Organisation: "Find your organisation",
  Academies: "Choose the academies to include",
  Campuses: "Tell us about your campuses",
  "Energy baseline": "Your current electricity spend",
  "Current systems": "What is already installed?",
  Objectives: "What matters most to you?",
  Contact: "Where should we send your report?",
};

const INTROS: Record<string, string> = {
  Organisation: "Start with the type of organisation, then search for it or enter it yourself.",
  Academies: "Include every academy or only some. You can change this later.",
  Campuses: "Add each campus you would like considered. This is optional.",
  "Energy baseline": "Optional. Share what you know. We will not estimate anything for you.",
  "Current systems": "Choose “Not sure” if you do not know. We can confirm it together later.",
  Objectives: "Choose as many as apply.",
  Contact: "Your report appears on screen straight away. We use these details to follow up on your assessment.",
};

type StepProps = { s: AssessmentState; errors: Errors; id: (name: string) => string };

// ---------- Step 1: organisation ----------

function OrganisationStep({ s, errors, id }: StepProps) {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<DirectoryResponse | null>(null);
  const [lookup, setLookup] = useState<"idle" | "loading" | "error">("idle");
  const [manualOpen, setManualOpen] = useState(false);
  const type = s.orgType;
  const manual = type === "college" || manualOpen || s.org?.source === "manual";
  const chosen = s.org?.source === "register" ? s.org : null;

  const setType = (value: OrgType) => {
    if (value === type) return;
    updateAssessment({ orgType: value, org: null, source: null, sites: [], selected: [], siteSpend: {}, spendScope: "whole" });
    setResult(null);
    setQuery("");
    setLookup("idle");
    setManualOpen(false);
  };

  const search = async () => {
    if (query.trim().length < 3 || (type !== "school" && type !== "trust")) return;
    setLookup("loading");
    try {
      const res = await fetch(`/api/assessment/search?type=${type}&q=${encodeURIComponent(query.trim())}`);
      if (!res.ok) throw new Error("lookup failed");
      setResult((await res.json()) as DirectoryResponse);
      setLookup("idle");
    } catch {
      setResult(null);
      setLookup("error");
      setManualOpen(true);
    }
  };

  const choose = (m: DirectoryMatch, source: DirectoryResponse["source"]) => {
    const { sites = [], ...org } = m;
    updateAssessment({
      org,
      source,
      sites,
      selected: sites.filter((x) => x.status !== "Closed").map((x) => x.id),
      siteSpend: {},
    });
    setManualOpen(false);
  };

  const setManual = (patch: Partial<NonNullable<AssessmentState["org"]>>) => {
    const base = s.org?.source === "manual" ? s.org : { name: "", source: "manual" as const };
    updateAssessment({ org: { ...base, ...patch, source: "manual" }, source: null, ...(s.org?.source === "register" ? { sites: [], selected: [] } : {}) });
  };

  return (
    <>
      <fieldset className={f.fieldset} id={id("orgType")}>
        <legend className={f.label}>What type of organisation is it?</legend>
        {errors.orgType && <p className={f.error}>{errors.orgType}</p>}
        <div className={styles.choices}>
          {ORG_TYPES.map((o) => (
            <label key={o.value} className={styles.choice}>
              <input type="radio" name="orgType" checked={type === o.value} onChange={() => setType(o.value)} />
              <span>
                <strong>{o.label}</strong>
                <span className={styles.choiceHint}>{o.hint}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {(type === "school" || type === "trust") && !chosen && (
        <div className={`${f.field} ${errors.org ? f.invalid : ""}`} id={id("org")}>
          <label htmlFor={id("q")} className={f.label}>
            Search for your {type === "trust" ? "trust" : "school"}
          </label>
          <p className={f.hint} id={id("q-hint")}>
            {type === "trust" ? "Search by trust name, postcode or company number." : "Search by school name, postcode or URN."} Enter
            at least 3 characters.
          </p>
          {errors.org && <p className={f.error}>{errors.org}</p>}
          <div className={styles.searchRow}>
            <input
              id={id("q")}
              type="search"
              className={f.input}
              value={query}
              maxLength={80}
              autoComplete="off"
              aria-describedby={id("q-hint")}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  void search();
                }
              }}
            />
            <button type="button" className={styles.secondary} onClick={() => void search()} disabled={lookup === "loading"}>
              {lookup === "loading" ? "Searching…" : "Search"}
            </button>
          </div>

          <div aria-live="polite" className={styles.results}>
            {lookup === "error" && (
              <p className={styles.notice}>The lookup is not available right now. Please enter your details below instead.</p>
            )}
            {result && result.matches.length === 0 && (
              <p className={styles.notice}>
                No match found. Check the spelling, try the postcode, or enter your details manually below.
              </p>
            )}
            {result && result.matches.length > 0 && (
              <>
                <p className={styles.resultsHead}>
                  <span>
                    {result.matches.length} {result.matches.length === 1 ? "match" : "matches"}
                  </span>
                  <SourceNote source={result.source} />
                </p>
                <ul className={styles.matches}>
                  {result.matches.map((m) => (
                    <li key={m.id} className={styles.match}>
                      <div>
                        <p className={styles.matchName}>{m.name}</p>
                        <p className={styles.matchMeta}>{describe(m)}</p>
                      </div>
                      {m.status === "Closed" ? (
                        <span className={styles.closed}>Closed</span>
                      ) : (
                        <button type="button" className={styles.secondary} onClick={() => choose(m, result.source)}>
                          Select<span className="visually-hidden"> {m.name}</span>
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          {!manual && (
            <button type="button" className={styles.linkButton} onClick={() => setManualOpen(true)}>
              I cannot find it: enter details manually
            </button>
          )}
        </div>
      )}

      {chosen && (
        <div className={styles.chosen} id={id("org")}>
          <div>
            <p className={styles.matchName}>{chosen.name}</p>
            <p className={styles.matchMeta}>{describe(chosen)}</p>
            {type === "school" && (
              <p className={styles.matchMeta}>
                {chosen.trustName ? (
                  <>
                    Part of <strong>{chosen.trustName}</strong>
                  </>
                ) : (
                  "Not part of an academy trust"
                )}
              </p>
            )}
            {type === "trust" && (
              <p className={styles.matchMeta}>
                {s.sites.length} academies listed. You will choose which to include next.
              </p>
            )}
            {s.source && <SourceNote source={s.source} />}
          </div>
          <button
            type="button"
            className={styles.secondary}
            onClick={() => updateAssessment({ org: null, source: null, sites: [], selected: [], siteSpend: {} })}
          >
            Change
          </button>
        </div>
      )}

      {type && !chosen && manual && (
        <div className={styles.manual} id={type === "college" ? id("org") : undefined}>
          {type === "college" ? (
            <p className={styles.notice}>
              The schools register does not hold a complete list of colleges and campuses, so please enter your college
              yourself.
            </p>
          ) : (
            <p className={f.label}>Enter your details manually</p>
          )}
          {type === "college" && errors.org && <p className={f.error}>{errors.org}</p>}
          <TextField
            id={id("manual-name")}
            label={type === "trust" ? "Trust name" : type === "college" ? "College name" : "School name"}
            value={s.org?.source === "manual" ? s.org.name : ""}
            onChange={(v) => setManual({ name: v })}
            autoComplete="organization"
          />
          <div className={f.row}>
            <TextField
              id={id("manual-postcode")}
              label="Postcode"
              optional
              value={(s.org?.source === "manual" && s.org.postcode) || ""}
              onChange={(v) => setManual({ postcode: v })}
              autoComplete="postal-code"
              maxLength={10}
            />
            {type === "school" && (
              <TextField
                id={id("manual-urn")}
                label="URN"
                optional
                hint="The school’s 6-digit unique reference number, if you know it."
                value={(s.org?.source === "manual" && s.org.urn) || ""}
                onChange={(v) => setManual({ urn: v })}
                maxLength={8}
              />
            )}
            {type === "college" && (
              <TextField
                id={id("manual-ukprn")}
                label="UKPRN"
                optional
                hint="The college’s UK provider reference number, if you know it."
                value={(s.org?.source === "manual" && s.org.ukprn) || ""}
                onChange={(v) => setManual({ ukprn: v })}
                maxLength={10}
              />
            )}
          </div>
        </div>
      )}
    </>
  );
}

function describe(m: { urn?: string; companyNumber?: string; phase?: string; town?: string; postcode?: string }) {
  return [m.phase, [m.town, m.postcode].filter(Boolean).join(" "), m.urn && `URN ${m.urn}`, m.companyNumber && `Company no. ${m.companyNumber}`]
    .filter(Boolean)
    .join(" · ");
}

export function SourceNote({ source }: { source: NonNullable<AssessmentState["source"]> }) {
  return (
    <span className={styles.source}>
      {source.sample && <Tag kind="illustrative">Sample data</Tag>}
      <span>
        Source: {source.name}, snapshot {formatDate(source.snapshot)}
        {source.sample && ". These are invented records, not real schools."}
      </span>
    </span>
  );
}

// ---------- Step 2: academies or campuses ----------

function PortfolioStep({ s, errors, id }: StepProps) {
  const [filter, setFilter] = useState("");
  const [draft, setDraft] = useState("");
  const [duplicate, setDuplicate] = useState(false);
  const college = s.orgType === "college";
  const noun = college ? "campus" : "academy";
  const selectable = s.sites.filter((x) => x.status !== "Closed");
  const shown = s.sites.filter((x) => !filter.trim() || `${x.name} ${x.town ?? ""} ${x.postcode ?? ""} ${x.urn ?? ""}`.toLowerCase().includes(filter.trim().toLowerCase()));

  const toggle = (siteId: string) =>
    updateAssessment({ selected: s.selected.includes(siteId) ? s.selected.filter((x) => x !== siteId) : [...s.selected, siteId] });

  const add = () => {
    const name = draft.trim().slice(0, 120);
    if (!name) return;
    const key = name.toLowerCase().replace(/\s+/g, " ");
    if (s.sites.some((x) => x.name.toLowerCase().replace(/\s+/g, " ") === key)) {
      setDuplicate(true);
      return;
    }
    const site: Site = { id: `manual-${Date.now().toString(36)}`, name, source: "manual" };
    updateAssessment({ sites: [...s.sites, site], selected: [...s.selected, site.id] });
    setDraft("");
    setDuplicate(false);
  };

  const remove = (siteId: string) => {
    const siteSpend = Object.fromEntries(Object.entries(s.siteSpend).filter(([k]) => k !== siteId));
    updateAssessment({ sites: s.sites.filter((x) => x.id !== siteId), selected: s.selected.filter((x) => x !== siteId), siteSpend });
  };

  return (
    <>
      {s.sites.length > 0 && (
        <fieldset className={`${f.fieldset} ${errors.sites ? f.invalid : ""}`} id={id("sites")}>
          <legend className={f.label}>
            {college ? "Campuses" : "Academies"} to include{" "}
            <span className={f.optional}>
              ({s.selected.length} of {selectable.length} selected)
            </span>
          </legend>
          {errors.sites && <p className={f.error}>{errors.sites}</p>}

          {!college && (
            <div className={styles.listTools}>
              {s.sites.length > 5 && (
                <div className={styles.filter}>
                  <label htmlFor={id("filter")} className="visually-hidden">
                    Filter academies
                  </label>
                  <input
                    id={id("filter")}
                    type="search"
                    className={f.input}
                    placeholder="Filter by name, town or URN"
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                  />
                </div>
              )}
              <button type="button" className={styles.linkButton} onClick={() => updateAssessment({ selected: selectable.map((x) => x.id) })}>
                Select all
              </button>
              <button type="button" className={styles.linkButton} onClick={() => updateAssessment({ selected: [] })}>
                Clear all
              </button>
            </div>
          )}

          <ul className={styles.sites}>
            {shown.map((site) => {
              const closed = site.status === "Closed";
              return (
                <li key={site.id} className={styles.site}>
                  <label className={`${f.check} ${styles.siteLabel}`}>
                    <input type="checkbox" checked={s.selected.includes(site.id)} disabled={closed} onChange={() => toggle(site.id)} />
                    <span>
                      <strong>{site.name}</strong>
                      <span className={styles.matchMeta}>
                        {closed ? "Closed: cannot be included" : site.source === "manual" ? "Entered by you" : describe(site)}
                      </span>
                    </span>
                  </label>
                  {site.source === "manual" && (
                    <button type="button" className={styles.linkButton} onClick={() => remove(site.id)}>
                      Remove<span className="visually-hidden"> {site.name}</span>
                    </button>
                  )}
                </li>
              );
            })}
            {shown.length === 0 && <li className={styles.notice}>No {noun} matches that filter.</li>}
          </ul>
          {s.source && s.org?.source === "register" && <SourceNote source={s.source} />}
        </fieldset>
      )}

      {s.sites.length === 0 && !college && (
        <p className={`${styles.notice} ${errors.sites ? f.error : ""}`} id={id("sites")}>
          {errors.sites ?? "You entered your trust manually, so please add the academies you would like considered."}
        </p>
      )}

      <div className={f.field}>
        <label htmlFor={id("add")} className={f.label}>
          Add {college ? "a campus" : "an academy that is not listed"} <span className={f.optional}>(optional)</span>
        </label>
        {duplicate && <p className={f.error}>That {noun} is already in the list.</p>}
        <div className={styles.searchRow}>
          <input
            id={id("add")}
            className={f.input}
            value={draft}
            maxLength={120}
            onChange={(e) => {
              setDraft(e.target.value);
              setDuplicate(false);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                add();
              }
            }}
          />
          <button type="button" className={styles.secondary} onClick={add}>
            Add
          </button>
        </div>
      </div>
    </>
  );
}

// ---------- Step 3: energy baseline ----------

function BaselineStep({ s, errors, id }: StepProps) {
  const chosen = s.sites.filter((x) => s.selected.includes(x.id));
  const multi = s.orgType !== "school" && chosen.length > 1;
  const whole = s.orgType === "trust" ? "the whole trust" : "the whole college";
  const perSite = multi && s.spendScope === "sites";

  return (
    <>
      {multi && (
        <fieldset className={f.fieldset}>
          <legend className={f.label}>How would you like to share spend?</legend>
          <div className={f.options}>
            <label className={f.option}>
              <input type="radio" name="scope" checked={s.spendScope === "whole"} onChange={() => updateAssessment({ spendScope: "whole" })} />
              <span>One figure for {whole}</span>
            </label>
            <label className={f.option}>
              <input type="radio" name="scope" checked={s.spendScope === "sites"} onChange={() => updateAssessment({ spendScope: "sites" })} />
              <span>A figure for each site</span>
            </label>
          </div>
        </fieldset>
      )}

      {!perSite && (
        <>
          <div className={f.field}>
            <label htmlFor={id("spendRange")} className={f.label}>
              Annual electricity spend <span className={f.optional}>(optional)</span>
            </label>
            <select id={id("spendRange")} className={f.input} value={s.spendRange} onChange={(e) => updateAssessment({ spendRange: e.target.value })}>
              <option value="">Not sure or prefer not to say</option>
              {SPEND_RANGES.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </div>
          <TextField
            id={id("spendExact")}
            label="Or an exact annual figure in pounds"
            optional
            hint="For example 85,000. Leave blank if you do not have it to hand."
            error={errors.spendExact}
            value={s.spendExact}
            onChange={(v) => updateAssessment({ spendExact: v })}
            inputMode="decimal"
            maxLength={14}
          />
        </>
      )}

      {perSite && (
        <fieldset className={f.fieldset}>
          <legend className={f.label}>
            Annual electricity spend for each site, in pounds <span className={f.optional}>(optional)</span>
          </legend>
          <p className={f.hint}>Fill in the ones you know and leave the rest blank.</p>
          <div className={styles.siteSpend}>
            {chosen.map((site) => (
              <TextField
                key={site.id}
                id={id(`spend-${site.id}`)}
                label={site.name}
                error={errors[`spend-${site.id}`]}
                value={s.siteSpend[site.id] ?? ""}
                onChange={(v) => updateAssessment({ siteSpend: { ...s.siteSpend, [site.id]: v } })}
                inputMode="decimal"
                maxLength={14}
              />
            ))}
          </div>
        </fieldset>
      )}

      <div className={f.field}>
        <label htmlFor={id("billing")} className={f.label}>
          Which period does this cover? <span className={f.optional}>(optional)</span>
        </label>
        <select id={id("billing")} className={f.input} value={s.billingPeriod} onChange={(e) => updateAssessment({ billingPeriod: e.target.value })}>
          <option value="">Choose a period</option>
          {BILLING_PERIODS.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </div>
    </>
  );
}

// ---------- Step 4: current systems ----------

function SystemsStep({ s, errors, id }: StepProps) {
  const question = (name: "solar" | "battery" | "monitoring", legend: string) => (
    <fieldset className={`${f.fieldset} ${errors[name] ? f.invalid : ""}`} id={id(name)}>
      <legend className={f.label}>{legend}</legend>
      {errors[name] && <p className={f.error}>{errors[name]}</p>}
      <div className={f.options}>
        {(Object.keys(SYSTEM_LABELS) as YesNoUnsure[]).map((v) => (
          <label key={v} className={f.option}>
            <input type="radio" name={name} checked={s[name] === v} onChange={() => updateAssessment({ [name]: v })} />
            <span>{SYSTEM_LABELS[v]}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );

  return (
    <>
      {question("solar", "Are solar panels already installed?")}
      {s.solar === "yes" && (
        <TextField
          id={id("solarCapacity")}
          label="Approximate solar capacity"
          optional
          hint="For example 50 kWp, if you know it."
          value={s.solarCapacity}
          onChange={(v) => updateAssessment({ solarCapacity: v })}
          maxLength={40}
        />
      )}
      {question("battery", "Is battery storage already installed?")}
      {s.battery === "yes" && (
        <TextField
          id={id("batteryCapacity")}
          label="Approximate battery capacity"
          optional
          hint="For example 100 kWh, if you know it."
          value={s.batteryCapacity}
          onChange={(v) => updateAssessment({ batteryCapacity: v })}
          maxLength={40}
        />
      )}
      {question("monitoring", "Is energy monitoring already in place?")}
    </>
  );
}

// ---------- Step 5: objectives ----------

function ObjectivesStep({ s, errors, id }: StepProps) {
  const toggle = (value: string) =>
    updateAssessment({ objectives: s.objectives.includes(value) ? s.objectives.filter((x) => x !== value) : [...s.objectives, value] });
  return (
    <fieldset className={`${f.fieldset} ${errors.objectives ? f.invalid : ""}`} id={id("objectives")}>
      <legend className={f.label}>Your objectives</legend>
      {errors.objectives && <p className={f.error}>{errors.objectives}</p>}
      <div className={`${styles.choices} ${styles.two}`}>
        {OBJECTIVES.map((o) => (
          <label key={o.value} className={styles.choice}>
            <input type="checkbox" checked={s.objectives.includes(o.value)} onChange={() => toggle(o.value)} />
            <span>
              <strong>{o.label}</strong>
              <span className={styles.choiceHint}>{o.hint}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

// ---------- Step 6: contact ----------

function ContactStep({ s, errors, id }: StepProps) {
  return (
    <>
      <div className={f.row}>
        <TextField id={id("name")} label="Name" error={errors.name} value={s.name} onChange={(v) => updateAssessment({ name: v })} autoComplete="name" />
        <TextField id={id("role")} label="Role" optional value={s.role} onChange={(v) => updateAssessment({ role: v })} autoComplete="organization-title" />
      </div>
      <div className={f.row}>
        <TextField
          id={id("email")}
          label="Work email"
          type="email"
          error={errors.email}
          value={s.email}
          onChange={(v) => updateAssessment({ email: v })}
          autoComplete="email"
        />
        <TextField
          id={id("phone")}
          label="Telephone"
          type="tel"
          optional
          value={s.phone}
          onChange={(v) => updateAssessment({ phone: v })}
          autoComplete="tel"
          maxLength={40}
        />
      </div>
      <p className={styles.orgLine}>
        Organisation: <strong>{s.org?.name}</strong>
      </p>
      <div className={f.field}>
        <label className={f.check} htmlFor={id("alerts")}>
          <input id={id("alerts")} type="checkbox" checked={s.alerts} onChange={(e) => updateAssessment({ alerts: e.target.checked })} />
          <span>
            Yes, also send me occasional energy alerts and updates from Education Energy Partners by email. I can
            unsubscribe at any time. <span className={f.optional}>(optional)</span>
          </span>
        </label>
      </div>
      <p className={f.privacy}>
        We use your details to prepare your report and to follow up on this assessment. Completing the assessment does
        not add you to marketing emails. See our <Link href="/privacy">privacy notice</Link>.
      </p>
    </>
  );
}

// ---------- Shared field ----------

function TextField({
  id,
  label,
  value,
  onChange,
  optional,
  hint,
  error,
  type = "text",
  autoComplete,
  inputMode,
  maxLength = 200,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  optional?: boolean;
  hint?: string;
  error?: string;
  type?: string;
  autoComplete?: string;
  inputMode?: "decimal";
  maxLength?: number;
}): ReactNode {
  return (
    <div className={`${f.field} ${error ? f.invalid : ""}`}>
      <label htmlFor={id} className={f.label}>
        {label} {optional && <span className={f.optional}>(optional)</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className={f.hint}>
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className={f.error}>
          {error}
        </p>
      )}
      <input
        id={id}
        type={type}
        className={f.input}
        value={value}
        maxLength={maxLength}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={error ? true : undefined}
        aria-describedby={[error ? `${id}-error` : "", hint ? `${id}-hint` : ""].filter(Boolean).join(" ") || undefined}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
