import { OBJECTIVES, type AssessmentState, type Site, type YesNoUnsure } from "./types";

/**
 * Turns assessment answers into the Energy Opportunity Report.
 * Guardrails (spec §7): qualitative only. No savings figures, no eligibility decisions,
 * and nothing presented as verified unless it came from the register.
 */

export type Opportunity = {
  technology: string;
  status: "Worth exploring" | "Already in place" | "To confirm";
  summary: string;
  points: string[];
  href: string;
};

export type FundingRoute = { name: string; summary: string; check: string; highlight?: string };

export type Report = {
  sites: Site[];
  objectives: string[];
  opportunities: Opportunity[];
  funding: FundingRoute[];
  fundingCaveats: string[];
  known: [string, string][];
  supplied: [string, string][];
  nextSteps: string[];
  assumptions: string[];
};

const has = (s: AssessmentState, objective: string) => s.objectives.includes(objective);

function status(answer: YesNoUnsure | ""): Opportunity["status"] {
  if (answer === "yes") return "Already in place";
  if (answer === "no") return "Worth exploring";
  return "To confirm";
}

export function selectedSites(s: AssessmentState): Site[] {
  if (s.orgType === "school" && s.org) {
    return [{ id: s.org.id ?? "school", name: s.org.name, urn: s.org.urn, phase: s.org.phase, town: s.org.town, postcode: s.org.postcode, source: s.org.source }];
  }
  return s.sites.filter((site) => s.selected.includes(site.id));
}

export function spendSummary(s: AssessmentState): string {
  if (s.spendScope === "sites") {
    const given = Object.values(s.siteSpend).filter((v) => v.trim()).length;
    if (given) return `Supplied for ${given} ${given === 1 ? "site" : "sites"}`;
  }
  if (s.spendExact.trim()) return `£${s.spendExact.trim().replace(/^£/, "")} a year`;
  if (s.spendRange) return `${s.spendRange} a year`;
  return "Not supplied";
}

export function buildReport(s: AssessmentState): Report {
  const sites = selectedSites(s);
  const many = sites.length > 1;
  const place = many ? "each site" : "the site";

  const solar: Opportunity = {
    technology: "Solar PV",
    status: status(s.solar),
    href: "/solutions/solar",
    summary:
      s.solar === "yes"
        ? "You already generate some electricity on site. The question is how well the system performs and whether there is scope to add more."
        : s.solar === "no"
          ? "Generating electricity on site could reduce the amount bought from the grid. Whether it suits your estate depends on the buildings."
          : "The first step is to confirm whether any solar is already installed and who owns it.",
    points: [
      s.solar === "yes"
        ? "Review generation records, maintenance arrangements and any existing contract terms."
        : `Suitability depends on roof condition, shading, orientation, available space and electrical infrastructure at ${place}.`,
      "Roof ownership, planning considerations and metering all need checking before a proposal.",
      ...(many ? ["Not every site will suit the same solution. A portfolio review helps prioritise."] : []),
    ],
  };

  const battery: Opportunity = {
    technology: "Battery storage",
    status: status(s.battery),
    href: "/solutions/battery-storage",
    summary:
      s.battery === "yes"
        ? "Storage is already installed. It is worth checking how it is operated and whether it is delivering what was expected."
        : s.solar === "yes"
          ? "With solar already in place, storage may help you use more of your own generation. It needs a financial case of its own."
          : "Storage can shift some energy to later in the day. It adds cost and complexity, so it should be tested rather than assumed.",
    points: [
      "The business case depends on usage patterns, tariff structures, system design and operating strategy.",
      ...(has(s, "security")
        ? ["You chose energy security. Most conventional systems do not provide power during an outage without additional backup and islanding capability."]
        : []),
    ],
  };

  const monitoring: Opportunity = {
    technology: "Intelligent energy management",
    status: status(s.monitoring),
    href: "/solutions/energy-management",
    summary:
      s.monitoring === "yes"
        ? "You already have some visibility of energy use. That information can inform any investment decision."
        : "Understanding when, where and how electricity is used is a sensible starting point, with or without new equipment.",
    points: [
      "Better information can reveal unusual demand and out-of-hours consumption.",
      ...(many ? ["Consistent reporting across sites supports clearer conversations about cost and performance."] : []),
      ...(has(s, "education")
        ? ["You chose support for teaching. Where systems and permissions allow, selected energy data can support learning."]
        : []),
    ],
  };

  const funding: FundingRoute[] = [
    {
      name: "Power purchase agreement (PPA)",
      summary:
        "A third party funds, installs and maintains the equipment, and you buy the electricity generated at a contracted rate.",
      check: "Contracted price, indexation, term and land arrangements.",
      highlight: has(s, "capital")
        ? "You chose to limit upfront capital. A PPA typically needs no upfront installation capital, but it is a long-term commitment with an ongoing cost."
        : undefined,
    },
    {
      name: "Lease or finance",
      summary: "Payments are spread over an agreed term. Ownership and maintenance responsibilities depend on the contract.",
      check: "Interest, security, residual value and total repayment.",
    },
    {
      name: "Outright purchase",
      summary: "The school or responsible body funds the project and usually owns the equipment.",
      check: "Capital availability, maintenance provision, generation risk and lifecycle replacements.",
    },
  ];

  const org = s.org;
  const fromRegister = org?.source === "register";
  const known: [string, string][] = [];
  if (org && fromRegister) {
    known.push(["Organisation", org.name]);
    if (org.urn) known.push(["URN", org.urn]);
    if (org.companyNumber) known.push(["Company number", org.companyNumber]);
    if (org.phase) known.push(["Phase", org.phase]);
    if (org.town) known.push(["Location", [org.town, org.postcode].filter(Boolean).join(", ")]);
    if (s.orgType === "school") known.push(["Trust", org.trustName ?? "Not part of a trust"]);
    if (s.orgType === "trust") known.push(["Academies in trust", String(s.sites.filter((x) => x.source === "register").length)]);
  }

  const answer = (a: YesNoUnsure | "", capacity: string) =>
    a === "yes" ? `Yes${capacity.trim() ? ` (${capacity.trim()})` : ""}` : a === "no" ? "No" : "Not sure";

  const supplied: [string, string][] = [];
  if (org && !fromRegister) supplied.push(["Organisation", org.name]);
  if (many || s.orgType !== "school") supplied.push(["Sites included", String(sites.length)]);
  supplied.push(
    ["Annual electricity spend", spendSummary(s)],
    ["Billing period", s.billingPeriod || "Not supplied"],
    ["Solar installed", answer(s.solar, s.solarCapacity)],
    ["Battery storage installed", answer(s.battery, s.batteryCapacity)],
    ["Energy monitoring in place", answer(s.monitoring, "")],
  );

  const nextSteps = [
    "Gather 12 months of electricity consumption data and current tariff details" + (many ? " for each selected site." : "."),
    "Confirm roof condition, age and ownership, and any planned estate works.",
    ...(s.solar === "unsure" || s.battery === "unsure" || s.monitoring === "unsure"
      ? ["Confirm what energy equipment is already installed, and under what contract."]
      : []),
    ...(many ? ["Agree which sites to prioritise for a first review."] : []),
    "Check your governance, approval and procurement requirements, including current DfE guidance for schools and colleges in England.",
    "Request a call with EEP to talk through the opportunity and the evidence a proposal would need.",
  ];

  return {
    sites,
    objectives: OBJECTIVES.filter((o) => s.objectives.includes(o.value)).map((o) => o.label),
    opportunities: [solar, battery, monitoring],
    funding,
    fundingCaveats: [
      "Funding availability is subject to eligibility and provider terms. This report does not assess eligibility.",
      "No upfront installation payment does not mean no ongoing cost. Compare the whole agreement, not the first-year headline.",
      "Schools and colleges in England should check current DfE PPA guidance and any required approvals before proceeding.",
    ],
    known,
    supplied,
    nextSteps,
    assumptions: [
      "This report is based only on the answers you gave and, where shown, register details. Nothing has been verified on site.",
      "It contains no savings estimate. A financial case needs consumption data, tariff details, surveys and contractual checks.",
      "It is not an energy audit, a tariff quotation, a roof survey or an eligibility decision.",
    ],
  };
}
