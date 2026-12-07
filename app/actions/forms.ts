"use server";

import { headers } from "next/headers";
import { EMAIL_PATTERN as EMAIL, MIN_FILL_MS, rateLimited, sendMail } from "@/lib/email";

/**
 * Handles the three site forms (education enquiry, partner enquiry, alerts sign-up).
 * All three email one configurable mailbox (FORM_RECIPIENT_EMAIL) with a clear subject prefix.
 * Email-only by design: nothing is stored, and no personal data is logged.
 *
 * Sending is in lib/email.ts. If email is not configured the form returns a clear
 * "not connected yet" error rather than pretending to send.
 */

export type FormKind = "education" | "partner" | "alerts";

export type FormState = {
  status: "idle" | "success" | "error";
  message?: string;
  /** Field name → error message, for the inline errors and the error summary. */
  errors?: Record<string, string>;
  /** Echoed back so the form keeps what the user typed after an error. */
  values?: Record<string, string>;
};

const LIMITS = { short: 200, long: 5000 };
const ORG_TYPES = ["Funding provider", "Technology manufacturer", "Installation or delivery", "Other"];
const TOPICS = ["Funding and PPAs", "DfE guidance", "Procurement", "Technology"];

const text = (fd: FormData, name: string) => String(fd.get(name) ?? "").trim();

export async function submitForm(kind: FormKind, _prev: FormState, fd: FormData): Promise<FormState> {
  const values: Record<string, string> = {};
  for (const [k, v] of fd.entries()) if (typeof v === "string" && !k.startsWith("$")) values[k] = v;
  delete values.website;
  delete values.started;

  // Bots: hidden honeypot field filled in, or submitted implausibly fast. Pretend success.
  const started = Number(fd.get("started"));
  if (text(fd, "website") || (started && Date.now() - started < MIN_FILL_MS)) {
    return { status: "success" };
  }

  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (rateLimited(`${kind}:${ip}`)) {
    return { status: "error", message: "Too many attempts. Please wait a few minutes and try again.", values };
  }

  const errors: Record<string, string> = {};
  const need = (name: string, label: string, max = LIMITS.short) => {
    const v = text(fd, name);
    if (!v) errors[name] = `Enter ${label}`;
    else if (v.length > max) errors[name] = `${label[0].toUpperCase()}${label.slice(1)} is too long`;
    return v;
  };
  const optional = (name: string, max = LIMITS.short) => text(fd, name).slice(0, max);
  const email = (name: string) => {
    const v = need(name, "an email address");
    if (v && !EMAIL.test(v)) errors[name] = "Enter an email address in the correct format, like name@school.org.uk";
    return v;
  };

  const lines: [string, string][] = [];
  let subject = "";

  if (kind === "education") {
    const name = need("name", "your name");
    const role = optional("role");
    const organisation = need("organisation", "your school, trust or college");
    const from = email("email");
    const phone = optional("phone", 40);
    const message = need("message", "a message", LIMITS.long);
    if (fd.get("privacy") !== "on") errors.privacy = "Confirm you have read how we use your details";
    const ref = optional("assessment_ref", 64);
    subject = `[EEP education enquiry] ${organisation}`;
    lines.push(["Name", name], ["Role", role], ["Organisation", organisation], ["Email", from], ["Telephone", phone]);
    if (ref) lines.push(["Assessment reference", ref]);
    lines.push(["Message", message]);
  } else if (kind === "partner") {
    const name = need("name", "your name");
    const company = need("company", "your company");
    const from = email("email");
    const type = text(fd, "org_type");
    if (!ORG_TYPES.includes(type)) errors.org_type = "Choose the type of organisation";
    const message = need("message", "a message", LIMITS.long);
    subject = `[EEP partner enquiry] ${company}`;
    lines.push(["Name", name], ["Company", company], ["Business email", from], ["Organisation type", type], ["Message", message]);
    const utm = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]
      .map((k) => [k, optional(k, 120)] as [string, string])
      .filter(([, v]) => v);
    if (utm.length) lines.push(["Campaign source", utm.map(([k, v]) => `${k}=${v}`).join(", ")]);
  } else {
    const from = email("email");
    const organisation = optional("organisation");
    const topics = fd.getAll("topics").map(String).filter((t) => TOPICS.includes(t));
    if (fd.get("consent") !== "on") errors.consent = "Tick the box to confirm you want to receive energy alerts";
    subject = "[EEP alerts sign-up] New subscriber request";
    lines.push(
      ["Email", from],
      ["Organisation", organisation],
      ["Topics", topics.join(", ") || "All topics"],
      ["Consent", "Ticked an unchecked consent box to receive EEP energy alerts by email"],
      ["Consent recorded", new Date().toISOString()],
      ["Source", "Website /alerts form"],
    );
  }

  if (Object.keys(errors).length) {
    return { status: "error", message: "There is a problem with your submission", errors, values };
  }

  const replyTo = lines.find(([k]) => k === "Email" || k === "Business email")?.[1];
  const result = await sendMail({ subject, lines, replyTo, tag: kind });
  if (result === "sent") return { status: "success" };
  return {
    status: "error",
    message:
      result === "unconfigured"
        ? "Sorry, our online form is not connected yet, so your message was not sent. Please try again later."
        : "Sorry, we could not send your message just now. Please try again in a few minutes.",
    values,
  };
}
