"use server";

import { randomBytes } from "node:crypto";
import { headers } from "next/headers";
import { EMAIL_PATTERN, MIN_FILL_MS, rateLimited, sendMail } from "@/lib/email";
import { selectedSites, spendSummary } from "@/lib/assessment/report";
import { OBJECTIVES, REPORT_VERSION, SYSTEM_LABELS, type AssessmentState } from "@/lib/assessment/types";

/**
 * Assessment submission and "Request a Call".
 * Email-only: answers are emailed to the EEP mailbox and nothing is stored on the server.
 * The browser keeps the answers for the report; the server only returns a reference.
 */

export type AssessmentResult =
  | { ok: true; ref: string; createdAt: string }
  | { ok: false; message: string; errors?: Record<string, string> };

export type Trap = { website: string; started: number };

const clip = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// Unambiguous characters only (no 0/O, 1/I), so a reference is easy to read out on a call.
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function newRef() {
  return "EEP-" + Array.from(randomBytes(8), (b) => ALPHABET[b % ALPHABET.length]).join("");
}

async function guard(tag: string, trap: Trap): Promise<"bot" | "limited" | "ok"> {
  if (clip(trap?.website) || (trap?.started && Date.now() - Number(trap.started) < MIN_FILL_MS)) return "bot";
  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  return rateLimited(`${tag}:${ip}`) ? "limited" : "ok";
}

const NOT_SENT = {
  unconfigured: "Sorry, the assessment is not connected to email yet, so your report could not be prepared. Please try again later.",
  failed: "Sorry, we could not prepare your report just now. Your answers are still here. Please try again in a few minutes.",
};

export async function submitAssessment(input: AssessmentState, trap: Trap): Promise<AssessmentResult> {
  const createdAt = new Date().toISOString();
  const g = await guard("assessment", trap);
  if (g === "bot") return { ok: true, ref: newRef(), createdAt };
  if (g === "limited") return { ok: false, message: "Too many attempts. Please wait a few minutes and try again." };

  const s = input ?? ({} as AssessmentState);
  const errors: Record<string, string> = {};
  const name = clip(s.name);
  const email = clip(s.email);
  const orgName = clip(s.org?.name);
  if (!name) errors.name = "Enter your name";
  if (!email) errors.email = "Enter an email address";
  else if (!EMAIL_PATTERN.test(email)) errors.email = "Enter an email address in the correct format, like name@school.org.uk";
  if (!orgName || !["school", "trust", "college"].includes(s.orgType)) {
    return { ok: false, message: "Tell us about your organisation first. Go back to step 1." };
  }
  if (Object.keys(errors).length) return { ok: false, message: "There is a problem with your details", errors };

  const ref = newRef();
  const sites = selectedSites(s).slice(0, 200);
  const objectives = OBJECTIVES.filter((o) => Array.isArray(s.objectives) && s.objectives.includes(o.value)).map((o) => o.label);
  const system = (a: string, capacity: unknown) =>
    (SYSTEM_LABELS[a as keyof typeof SYSTEM_LABELS] ?? "Not answered") + (clip(capacity, 60) ? ` (${clip(capacity, 60)})` : "");
  const siteSpend =
    s.spendScope === "sites"
      ? sites
          .filter((x) => clip(s.siteSpend?.[x.id], 40))
          .map((x) => `${clip(x.name)}: £${clip(s.siteSpend[x.id], 40).replace(/^£/, "")}`)
          .join("\n")
      : "";

  const lines: [string, string][] = [
    ["Assessment reference", ref],
    ["Organisation type", s.orgType],
    ["Organisation", orgName],
    [
      "Organisation details",
      [
        s.org?.urn && `URN ${clip(s.org.urn, 20)}`,
        s.org?.ukprn && `UKPRN ${clip(s.org.ukprn, 20)}`,
        s.org?.companyNumber && `Company number ${clip(s.org.companyNumber, 20)}`,
        clip(s.org?.town),
        clip(s.org?.postcode, 12),
        s.org?.trustName && `Trust: ${clip(s.org.trustName)}`,
      ]
        .filter(Boolean)
        .join(", "),
    ],
    [
      "Organisation found by",
      s.org?.source === "register"
        ? `Lookup (${clip(s.source?.name)}, snapshot ${clip(s.source?.snapshot, 20)}${s.source?.sample ? ", SAMPLE DATA: not a real organisation" : ""})`
        : "Entered manually",
    ],
    [
      `Sites included (${sites.length})`,
      sites.map((x) => `${clip(x.name)}${x.urn ? ` (URN ${clip(x.urn, 20)})` : ""}${x.source === "manual" ? " [entered manually]" : ""}`).join("\n"),
    ],
    ["Annual electricity spend", spendSummary(s).slice(0, 80)],
    ["Spend by site", siteSpend],
    ["Billing period", clip(s.billingPeriod, 40)],
    ["Solar installed", system(s.solar, s.solarCapacity)],
    ["Battery storage installed", system(s.battery, s.batteryCapacity)],
    ["Energy monitoring in place", system(s.monitoring, "")],
    ["Objectives", objectives.join(", ")],
    ["Name", name],
    ["Role", clip(s.role)],
    ["Email", email],
    ["Telephone", clip(s.phone, 40)],
    [
      "Energy alerts",
      s.alerts === true
        ? `Opted in by ticking an unchecked box (${createdAt}, source: assessment). Add to the alerts list.`
        : "Did not opt in. Do not add to marketing emails.",
    ],
    ["Report version", REPORT_VERSION],
    ["Submitted", createdAt],
  ];

  const result = await sendMail({ subject: `[EEP assessment] ${orgName} (${ref})`, lines, replyTo: email, tag: "assessment" });
  if (result === "sent") return { ok: true, ref, createdAt };
  // Local development without email keys: let the journey continue so the report can be worked on.
  if (result === "unconfigured" && process.env.NODE_ENV !== "production") return { ok: true, ref, createdAt };
  return { ok: false, message: NOT_SENT[result] };
}

export type CallResult = { ok: boolean; message?: string };

/** "Request a Call" from the report: a simple notification, not a calendar booking. */
export async function requestCall(
  input: { ref: string; name: string; email: string; phone: string; organisation: string; note: string },
  trap: Trap,
): Promise<CallResult> {
  const g = await guard("call", trap);
  if (g === "bot") return { ok: true };
  if (g === "limited") return { ok: false, message: "Too many attempts. Please wait a few minutes and try again." };

  const ref = clip(input?.ref, 20);
  const email = clip(input?.email);
  if (!/^EEP-[A-Z0-9]{8}$/.test(ref) || !EMAIL_PATTERN.test(email)) {
    return { ok: false, message: "We could not find your assessment details. Please use the contact form instead." };
  }
  const organisation = clip(input.organisation);
  const result = await sendMail({
    subject: `[EEP call request] ${organisation} (${ref})`,
    lines: [
      ["Assessment reference", ref],
      ["Organisation", organisation],
      ["Name", clip(input.name)],
      ["Email", email],
      ["Telephone", clip(input.phone, 40)],
      ["Best time or note", clip(input.note, 500)],
      ["Requested", new Date().toISOString()],
    ],
    replyTo: email,
    tag: "call",
  });
  if (result === "sent") return { ok: true };
  if (result === "unconfigured" && process.env.NODE_ENV !== "production") return { ok: true };
  return {
    ok: false,
    message:
      result === "unconfigured"
        ? "Sorry, call requests are not connected to email yet. Please try again later."
        : "Sorry, we could not send your request just now. Please try again in a few minutes.",
  };
}
