"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/**
 * A <thead> whose first row locks below the site header, and whose rule then locks below that row.
 * The locking is plain CSS. This only measures the first row, whose height changes when names wrap,
 * and shares it as --names-height so the rule knows where to stop.
 */
export function StickyTableHead({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLTableSectionElement>(null);
  const [height, setHeight] = useState<number>();

  useEffect(() => {
    const row = ref.current?.firstElementChild;
    if (!row) return;
    const observer = new ResizeObserver(() => setHeight(row.getBoundingClientRect().height));
    observer.observe(row);
    return () => observer.disconnect();
  }, []);

  return (
    <thead ref={ref} role="rowgroup" style={height ? ({ "--names-height": `${height}px` } as CSSProperties) : undefined}>
      {children}
    </thead>
  );
}
