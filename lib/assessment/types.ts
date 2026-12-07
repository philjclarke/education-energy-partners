/** Shared types and option lists for the Energy Opportunity Assessment. Safe to import anywhere. */

export type OrgType = "school" | "trust" | "college";
export type Provenance = "register" | "manual";
export type YesNoUnsure = "yes" | "no" | "unsure";

/** One school, academy or campus. */
export type Site = {
  id: string;
  name: string;
  urn?: string;
  phase?: string;
  town?: string;
  postcode?: string;
  /** "Open" unless the register says otherwise. Closed sites cannot be selected. */
  status?: string;
  source: Provenance;
};

export type Organisation = {
  id?: string;
  name: string;
  urn?: string;
  ukprn?: string;
  companyNumber?: string;
  phase?: string;
  town?: string;
  postcode?: string;
  status?: string;
  /** For a school: the trust it belongs to, if any. */
  trustName?: string;
  source: Provenance;
};

/** Where register results came from, shown beside every match. */
export type DirectorySource = {
  name: string;
  /** ISO date of the data snapshot. */
  snapshot: string;
  /** True while the lookup runs on invented sample records. */
  sample: boolean;
};

export type DirectoryMatch = Organisation & { id: string; sites?: Site[] };

export type DirectoryResponse = {
  source: DirectorySource;
  matches: DirectoryMatch[];
};

export type AssessmentState = {
  step: number;
  orgType: OrgType | "";
  org: Organisation | null;
  /** Register details for the chosen organisation's source, if it came from the lookup. */
  source: DirectorySource | null;
  /** Every academy or campus that could be included. */
  sites: Site[];
  /** IDs of the sites the user chose to include. */
  selected: string[];
  spendRange: string;
  spendExact: string;
  billingPeriod: string;
  spendScope: "whole" | "sites";
  siteSpend: Record<string, string>;
  solar: YesNoUnsure | "";
  battery: YesNoUnsure | "";
  monitoring: YesNoUnsure | "";
  solarCapacity: string;
  batteryCapacity: string;
  objectives: string[];
  name: string;
  role: string;
  email: string;
  phone: string;
  alerts: boolean;
  /** Set once the assessment has been submitted. */
  ref: string;
  createdAt: string;
  callRequested: boolean;
};

export const EMPTY_STATE: AssessmentState = {
  step: 0,
  orgType: "",
  org: null,
  source: null,
  sites: [],
  selected: [],
  spendRange: "",
  spendExact: "",
  billingPeriod: "",
  spendScope: "whole",
  siteSpend: {},
  solar: "",
  battery: "",
  monitoring: "",
  solarCapacity: "",
  batteryCapacity: "",
  objectives: [],
  name: "",
  role: "",
  email: "",
  phone: "",
  alerts: false,
  ref: "",
  createdAt: "",
  callRequested: false,
};

export const ORG_TYPES: { value: OrgType; label: string; hint: string }[] = [
  { value: "school", label: "School", hint: "A single school or academy" },
  { value: "trust", label: "Academy trust", hint: "Several academies in one trust" },
  { value: "college", label: "College", hint: "A further education college" },
];

export const SPEND_RANGES = [
  "Under £25,000",
  "£25,000 to £50,000",
  "£50,000 to £100,000",
  "£100,000 to £250,000",
  "£250,000 to £500,000",
  "Over £500,000",
];

export const BILLING_PERIODS = ["Last 12 months", "Last financial year", "Last academic year", "Not sure"];

export const OBJECTIVES: { value: string; label: string; hint: string }[] = [
  { value: "bills", label: "Reduce electricity bills", hint: "Buy less electricity from the grid" },
  { value: "capital", label: "Limit upfront capital", hint: "Explore funded routes such as a PPA" },
  { value: "security", label: "Energy security", hint: "Reduce exposure to price and supply risk" },
  { value: "carbon", label: "Cut carbon", hint: "Support sustainability commitments" },
  { value: "education", label: "Support teaching", hint: "Use energy data for learning" },
  { value: "estate", label: "Estate planning", hint: "Fit energy into wider estate plans" },
];

export const SYSTEM_LABELS: Record<YesNoUnsure, string> = { yes: "Yes", no: "No", unsure: "Not sure" };

export const REPORT_VERSION = "Prototype report v0.1";

/** The step names for this organisation type. Single schools skip the portfolio step. */
export function stepsFor(orgType: OrgType | ""): string[] {
  const portfolio = orgType === "trust" ? ["Academies"] : orgType === "college" ? ["Campuses"] : [];
  return ["Organisation", ...portfolio, "Energy baseline", "Current systems", "Objectives", "Contact"];
}
