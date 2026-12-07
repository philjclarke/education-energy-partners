import type { Metadata } from "next";
import { Report } from "@/components/assessment/Report";

export const metadata: Metadata = {
  title: "Your Energy Opportunity Report",
  description: "Your personalised Energy Opportunity Report from Education Energy Partners.",
  alternates: { canonical: "/energy-assessment/report" },
};

/** The report is built in the browser from answers held in the tab; nothing personal is in the URL. */
export default function ReportPage() {
  return <Report />;
}
