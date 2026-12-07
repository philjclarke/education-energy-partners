import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Assessment } from "@/components/assessment/Assessment";

export const metadata: Metadata = {
  title: "Energy Opportunity Assessment",
  description: "Find your school or trust, answer a few questions and receive a personalised Energy Opportunity Report.",
  alternates: { canonical: "/energy-assessment" },
};

/** The assessment. Linked from every "Discover Your Potential Savings" CTA. */
export default function EnergyAssessmentPage() {
  return (
    <>
      <Hero
        eyebrow="Energy Opportunity Assessment"
        heading="Discover Your Potential Savings"
        body="Find your school or trust, tell us a little about its energy needs and receive a personalised Energy Opportunity Report."
        qualifier="It takes about five minutes. Your report will identify areas to explore; it is not a binding quote or verified savings forecast."
      />
      <Assessment />
    </>
  );
}
