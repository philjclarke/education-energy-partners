import type { Content } from "@prismicio/client";
import type { SliceComponentProps } from "@prismicio/react";
import { PrismicRichText } from "@prismicio/react";
import { Tag } from "@/components/ui/Tag";
import { heading, opt } from "@/lib/prismic-helpers";
import styles from "./RichText.module.css";

export type RichTextProps = SliceComponentProps<Content.RichTextSlice>;

/** Long-form prose (legal pages, notes). An optional status note flags drafts, e.g. "Draft pending legal review". */
export default function RichText({ slice }: RichTextProps) {
  const p = slice.primary;
  const title = heading(p.heading);
  return (
    <section className="section on-white" data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
      <div className={`container ${styles.wrap}`}>
        {opt(p.note) && <Tag kind="illustrative">{p.note}</Tag>}
        {opt(p.eyebrow) && <p className="eyebrow">{p.eyebrow}</p>}
        {title && <h2 className="h2">{title}</h2>}
        <div className={styles.prose}>
          <PrismicRichText field={p.body} />
        </div>
      </div>
    </section>
  );
}
