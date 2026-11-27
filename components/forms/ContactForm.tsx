"use client";

import { useActionState, useEffect, useId, useRef, type ReactNode } from "react";
import { submitForm, type FormKind, type FormState } from "@/app/actions/forms";
import styles from "./ContactForm.module.css";

const initial: FormState = { status: "idle" };
const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

/**
 * Education enquiry, partner enquiry or alerts sign-up.
 * Accessible pattern: error summary that takes focus, inline errors linked with aria-describedby.
 */
export function ContactForm({
  kind,
  submitLabel,
  privacyNote,
  successMessage,
}: {
  kind: FormKind;
  submitLabel: string;
  privacyNote?: string;
  successMessage: string;
}) {
  const [state, action, pending] = useActionState(submitForm.bind(null, kind), initial);
  const summaryRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const uid = useId();

  // Bot-detection timestamp, plus attribution/prefill from the URL. Written straight into
  // hidden inputs (browser only), so there is no extra render.
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const set = (name: string, value: string) => {
      const input = form.elements.namedItem(name);
      if (input instanceof HTMLInputElement) input.value = value;
    };
    set("started", String(Date.now()));
    const q = new URLSearchParams(window.location.search);
    if (kind === "partner") {
      for (const k of UTM) set(k, (q.get(k) ?? "").slice(0, 120));
    }
    const ref = q.get("ref");
    if (kind === "education" && ref && /^[A-Za-z0-9-]{4,64}$/.test(ref)) set("assessment_ref", ref);
  }, [kind, state]);

  useEffect(() => {
    if (state.status === "error") summaryRef.current?.focus();
    if (state.status === "success") doneRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={doneRef} tabIndex={-1} className={styles.success} role="status">
        <span className={styles.tick} aria-hidden="true" />
        <p>{successMessage}</p>
      </div>
    );
  }

  const errors = state.errors ?? {};
  const v = state.values ?? {};
  const id = (name: string) => `${uid}-${name}`;
  const err = (name: string) => (errors[name] ? `${id(name)}-error` : undefined);

  const field = (name: string, label: string, opts: { type?: string; optional?: boolean; autoComplete?: string; hint?: string } = {}) => (
    <Field id={id(name)} label={label} optional={opts.optional} error={errors[name]} hint={opts.hint}>
      <input
        id={id(name)}
        name={name}
        type={opts.type ?? "text"}
        defaultValue={v[name]}
        autoComplete={opts.autoComplete}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={[err(name), opts.hint ? `${id(name)}-hint` : ""].filter(Boolean).join(" ") || undefined}
        className={styles.input}
        maxLength={200}
      />
    </Field>
  );

  const message = (
    <Field id={id("message")} label="Message" error={errors.message}>
      <textarea
        id={id("message")}
        name="message"
        rows={6}
        defaultValue={v.message}
        aria-invalid={errors.message ? true : undefined}
        aria-describedby={err("message")}
        className={styles.input}
        maxLength={5000}
      />
    </Field>
  );

  return (
    <form ref={formRef} action={action} className={styles.form} noValidate>
      {state.status === "error" && (
        <div ref={summaryRef} tabIndex={-1} className={styles.summary} role="alert" aria-labelledby={`${uid}-summary`}>
          <p id={`${uid}-summary`} className={styles.summaryTitle}>
            {state.message}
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

      {kind === "education" && (
        <>
          <div className={styles.row}>
            {field("name", "Name", { autoComplete: "name" })}
            {field("role", "Role", { optional: true, autoComplete: "organization-title" })}
          </div>
          {field("organisation", "School, trust or college", { autoComplete: "organization" })}
          <div className={styles.row}>
            {field("email", "Email", { type: "email", autoComplete: "email" })}
            {field("phone", "Telephone", { type: "tel", optional: true, autoComplete: "tel" })}
          </div>
          {message}
          <Check id={id("privacy")} name="privacy" error={errors.privacy} checked={v.privacy === "on"}>
            I understand EEP will use these details to respond to my enquiry.
          </Check>
        </>
      )}

      {kind === "partner" && (
        <>
          <div className={styles.row}>
            {field("name", "Name", { autoComplete: "name" })}
            {field("company", "Company", { autoComplete: "organization" })}
          </div>
          {field("email", "Business email", { type: "email", autoComplete: "email" })}
          <fieldset className={styles.fieldset} aria-describedby={err("org_type")}>
            <legend className={styles.label}>Organisation type</legend>
            {errors.org_type && (
              <p id={`${id("org_type")}-error`} className={styles.error}>
                {errors.org_type}
              </p>
            )}
            <div className={styles.options} id={id("org_type")}>
              {["Funding provider", "Technology manufacturer", "Installation or delivery", "Other"].map((o) => (
                <label key={o} className={styles.option}>
                  <input type="radio" name="org_type" value={o} defaultChecked={v.org_type === o} />
                  <span>{o}</span>
                </label>
              ))}
            </div>
          </fieldset>
          {message}
        </>
      )}

      {kind === "alerts" && (
        <>
          {field("email", "Email", { type: "email", autoComplete: "email" })}
          {field("organisation", "Organisation", { optional: true, autoComplete: "organization" })}
          <fieldset className={styles.fieldset}>
            <legend className={styles.label}>
              Topics <span className={styles.optional}>(optional)</span>
            </legend>
            <div className={styles.options}>
              {["Funding and PPAs", "DfE guidance", "Procurement", "Technology"].map((t) => (
                <label key={t} className={styles.option}>
                  <input type="checkbox" name="topics" value={t} />
                  <span>{t}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <Check id={id("consent")} name="consent" error={errors.consent} checked={v.consent === "on"}>
            Yes, send me occasional energy alerts and updates from Education Energy Partners by email. I can unsubscribe
            at any time.
          </Check>
        </>
      )}

      {/* Bot traps: hidden from people and assistive technology */}
      <div className={styles.trap} aria-hidden="true">
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input type="hidden" name="started" />
      {kind === "partner" && UTM.map((k) => <input key={k} type="hidden" name={k} />)}
      {kind === "education" && <input type="hidden" name="assessment_ref" />}

      <div className={styles.actions}>
        <button type="submit" className={styles.submit} disabled={pending}>
          {pending ? "Sending…" : submitLabel}
        </button>
        {privacyNote && <p className={styles.privacy}>{privacyNote}</p>}
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  optional,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className={`${styles.field} ${error ? styles.invalid : ""}`}>
      <label htmlFor={id} className={styles.label}>
        {label} {optional && <span className={styles.optional}>(optional)</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className={styles.hint}>
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className={styles.error}>
          {error}
        </p>
      )}
      {children}
    </div>
  );
}

function Check({
  id,
  name,
  error,
  checked,
  children,
}: {
  id: string;
  name: string;
  error?: string;
  checked?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`${styles.field} ${error ? styles.invalid : ""}`}>
      {error && (
        <p id={`${id}-error`} className={styles.error}>
          {error}
        </p>
      )}
      <label className={styles.check} htmlFor={id}>
        <input id={id} type="checkbox" name={name} defaultChecked={checked} aria-describedby={error ? `${id}-error` : undefined} />
        <span>{children}</span>
      </label>
    </div>
  );
}
