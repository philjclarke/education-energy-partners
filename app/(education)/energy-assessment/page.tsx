import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { ProcessSteps } from "@/components/sections/ProcessSteps";

export const metadata: Metadata = {
  title: "Energy Opportunity Assessment",
  description: "Find your school or trust and receive a personalised Energy Opportunity Report.",
};

/**
 * Holding page until the assessment is built (build step 5: GIAS lookup, trust
 * academy selection, report and PDF). Linked from every "Discover Your Potential Savings" CTA.
 */
export default function EnergyAssessmentPage() {
  return (
    <>
      <Hero
        eyebrow="Energy Opportunity Assessment"
        heading="Discover Your Potential Savings"
        body="Find your school or trust, tell us a little about its energy needs and receive a personalised Energy Opportunity Report."
        qualifier="The online assessment is being finalised. In the meantime, tell us about your organisation and we will help identify the next sensible step."
        primary={{ label: "Send Your Enquiry", href: "/contact" }}
        secondary={{ label: "How it works", href: "/how-it-works" }}
      />
      <ProcessSteps
        eyebrow="What the assessment covers"
        heading="Seven short steps"
        intro="Your report will identify areas to explore; it is not a binding quote or verified savings forecast."
        steps={[
          { title: "Organisation", body: "Find your school, trust or college in the Department for Education’s public register, or enter it manually." },
          { title: "Portfolio", body: "For trusts, choose the academies to include." },
          { title: "Energy baseline", body: "Share annual electricity spend if you know it. Nothing is estimated for you." },
          { title: "Current systems", body: "Tell us about any solar, battery or monitoring already in place." },
          { title: "Objectives", body: "Choose what matters: bills, upfront capital, energy security, carbon, education or estate planning." },
          { title: "Contact", body: "Tell us who to send the report to. Alerts sign-up is separate and optional." },
          { title: "Report", body: "View your report on screen, download a PDF and request a call." },
        ]}
      />
    </>
  );
}
