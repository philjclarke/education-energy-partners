import type { Content } from "@prismicio/client";
import type { SliceComponentProps } from "@prismicio/react";
import { ContactForm as Form } from "@/components/forms/ContactForm";
import { heading, opt } from "@/lib/prismic-helpers";
import styles from "./ContactForm.module.css";

export type ContactFormProps = SliceComponentProps<Content.ContactFormSlice>;

const KIND = { default: "education", partner: "partner", alerts: "alerts" } as const;
const DEFAULTS = {
  education: { submit: "Send Your Enquiry", success: "Thank you. Your enquiry has been sent and we will be in touch." },
  partner: { submit: "Contact Us", success: "Thank you. Your message has been sent and we will be in touch." },
  alerts: { submit: "Sign Up for Alerts", success: "Thank you. We have received your sign-up request." },
};

/** Copy beside one of the three site forms. Variation picks the form. */
export default function ContactForm({ slice }: ContactFormProps) {
  const p = slice.primary;
  const kind = KIND[slice.variation];
  return (
    <section className="section on-white" data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          {opt(p.eyebrow) && <p className="eyebrow">{p.eyebrow}</p>}
          <h2 className="h2">{heading(p.heading)}</h2>
          {opt(p.body) && <p className="lede muted">{p.body}</p>}
        </div>
        <div className={styles.panel}>
          <Form
            kind={kind}
            submitLabel={opt(p.submit_label) ?? DEFAULTS[kind].submit}
            privacyNote={opt(p.privacy_note)}
            successMessage={opt(p.success_message) ?? DEFAULTS[kind].success}
          />
        </div>
      </div>
    </section>
  );
}
