import Link from "next/link";
import type { Cta } from "./Hero";
import { StickyTableHead } from "./StickyTableHead";
import styles from "./FundingComparison.module.css";

export type Mark = "yes" | "depends" | "no";

/** Read out by screen readers in place of the icon. */
const MARK_LABEL: Record<Mark, string> = {
  yes: "Typically yes",
  depends: "Partly, or depends on the contract",
  no: "Typically no",
};

export type ComparisonRow = {
  /** Starts a new group when filled. Shown as a heavier line; the name is only read by screen readers. */
  section?: string;
  criterion: string;
  /** One per route, in the same order as `routes`. */
  cells: { mark?: Mark; text: string }[];
};

/**
 * Detailed comparison for /funding/compare: routes across the top, criteria down the side.
 * Every mark carries a short explanation, because most answers vary by contract.
 * Word each criterion as a benefit, so a tick always reads the same way.
 * Guardrail (spec §6, §8): must not imply eligibility, guaranteed savings
 * or that every PPA is DfE-approved. Keep the footnote.
 */
export function FundingComparison({
  eyebrow,
  heading,
  body,
  routes,
  rows,
  footnote,
}: {
  eyebrow?: string;
  heading: string;
  body: string;
  routes: { name: string; summary?: string; link?: Cta }[];
  rows: ComparisonRow[];
  footnote: string;
}) {
  const groups = rows.reduce<ComparisonRow[][]>((all, row) => {
    if (row.section || all.length === 0) all.push([row]);
    else all[all.length - 1].push(row);
    return all;
  }, []);
  return (
    <section className="section on-white" aria-labelledby="comparison-heading">
      <div className="container">
        <div className={styles.head}>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2 id="comparison-heading" className="h2">
            {heading}
          </h2>
          <p className="lede muted">{body}</p>
        </div>

        {/* Roles are explicit because the phone layout changes `display`, which drops table semantics in some browsers. */}
        <table className={styles.table} role="table">
          <caption className="visually-hidden">Comparison of funding routes for school solar</caption>
          <StickyTableHead>
            {/* Route names lock below the site header; the summaries scroll away beneath them. */}
            <tr role="row" className={styles.names}>
              <td role="cell" />
              {routes.map((r) => (
                <th key={r.name} scope="col" role="columnheader">
                  {r.name}
                </th>
              ))}
            </tr>
            <tr role="row" className={styles.summaries}>
              <td role="cell" />
              {routes.map((r) => (
                <td key={r.name} role="cell">
                  <span className={styles.summaryRoute} aria-hidden="true">
                    {r.name}
                  </span>
                  {r.summary}
                  {r.link && (
                    <Link href={r.link.href} className={styles.link}>
                      {r.link.label}
                    </Link>
                  )}
                </td>
              ))}
            </tr>
            {/* The line above the first row. It scrolls up, meets the locked names and stays with them. */}
            <tr aria-hidden="true" className={styles.rule}>
              <td colSpan={routes.length + 1} />
            </tr>
          </StickyTableHead>
          {groups.map((group) => (
            <tbody key={group[0].criterion} role="rowgroup" aria-label={group[0].section} className={styles.group}>
              {group.map((row) => (
                <tr key={row.criterion} role="row" className={styles.row}>
                  <th scope="row" role="rowheader">
                    {row.criterion}
                  </th>
                  {routes.map((r, i) => {
                    const cell = row.cells[i];
                    return (
                      <td key={r.name} role="cell">
                        <span className={styles.cell}>
                          {cell?.mark && <MarkIcon mark={cell.mark} />}
                          <span>
                            {cell?.mark && <span className="visually-hidden">{MARK_LABEL[cell.mark]}: </span>}
                            {cell?.text}
                          </span>
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
        <p className={styles.footnote}>{footnote}</p>
      </div>
    </section>
  );
}

/** Only "yes" is coloured. The shapes differ, so the marks work without colour. */
function MarkIcon({ mark }: { mark: Mark }) {
  return (
    <svg viewBox="0 0 24 24" className={styles.mark} data-mark={mark} aria-hidden="true">
      <circle cx="12" cy="12" r="11" />
      <path d={mark === "yes" ? "M7 12.5l3.4 3.4L17 9" : mark === "depends" ? "M7 12h10" : "M8.5 8.5l7 7m0-7l-7 7"} />
    </svg>
  );
}
