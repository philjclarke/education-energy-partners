/**
 * Server-side email helpers shared by the site forms and the assessment.
 * Email-only by design: nothing is stored, and no personal data is logged.
 *
 * Sending uses Resend's HTTP API when RESEND_API_KEY, FORM_FROM_EMAIL and
 * FORM_RECIPIENT_EMAIL are set. Without them `sendMail` returns "unconfigured"
 * so callers can show an honest message rather than pretending to send.
 */

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Submissions faster than this after the form appeared are treated as bots. */
export const MIN_FILL_MS = 1500;

// Best-effort rate limit per server instance (serverless instances do not share memory).
const recent = new Map<string, number[]>();
export function rateLimited(key: string, max = 5) {
  const now = Date.now();
  const hits = (recent.get(key) ?? []).filter((t) => now - t < 10 * 60_000);
  hits.push(now);
  recent.set(key, hits);
  return hits.length > max;
}

export type MailResult = "sent" | "unconfigured" | "failed";

/** Sends one plain-text email to the configured mailbox. Retries once on a server or network error. */
export async function sendMail({
  subject,
  lines,
  replyTo,
  tag,
}: {
  subject: string;
  /** Label and value pairs. Empty values are left out. */
  lines: [string, string][];
  replyTo?: string;
  /** Short name for the server log, e.g. "partner". Never include personal data. */
  tag: string;
}): Promise<MailResult> {
  const to = process.env.FORM_RECIPIENT_EMAIL;
  const key = process.env.RESEND_API_KEY;
  const from = process.env.FORM_FROM_EMAIL;
  if (!to || !key || !from) {
    console.error(`[email] ${tag}: email sending is not configured`);
    return "unconfigured";
  }

  const text = lines
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}:\n${v}`)
    .join("\n\n");

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to: [to], subject, text, reply_to: replyTo }),
        signal: AbortSignal.timeout(10_000),
      });
      if (res.ok) return "sent";
      if (res.status < 500) break;
    } catch {
      // network error or timeout: retry once
    }
  }
  console.error(`[email] ${tag}: email provider did not accept the message`);
  return "failed";
}
