import type { DirectoryMatch, DirectoryResponse, DirectorySource, Site } from "./types";

/**
 * School and trust lookup for the assessment.
 *
 * PROTOTYPE: every record below is invented. None is a real school, trust, URN or postcode.
 * The live site will replace `searchDirectory` with a call to EdCo's Spirit API (real DfE
 * register data). Keep the function signature and the `DirectoryResponse` shape and nothing
 * else in the assessment needs to change. Set `sample: false` once real data is connected:
 * that removes the "Sample data" labels in the interface and the report.
 */

const SOURCE: DirectorySource = {
  name: "EEP sample register",
  snapshot: "2026-12-01",
  sample: true,
};

type TrustRecord = { id: string; name: string; companyNumber: string; town: string; postcode: string; academies: string[] };
type SchoolRecord = Site & { trustId?: string };

const school = (
  urn: string,
  name: string,
  phase: string,
  town: string,
  postcode: string,
  trustId?: string,
  status = "Open",
): SchoolRecord => ({ id: `urn-${urn}`, urn, name, phase, town, postcode, status, trustId, source: "register" });

const SCHOOLS: SchoolRecord[] = [
  // Northmere Learning Trust
  school("900101", "Northmere Academy", "Secondary", "Northmere", "XN1 4AB", "trust-01"),
  school("900102", "Elderby Primary Academy", "Primary", "Elderby", "XN2 7CD", "trust-01"),
  school("900103", "Wenlow Fields Primary Academy", "Primary", "Wenlow", "XN3 2EF", "trust-01"),
  school("900104", "Harrowfield High Academy", "Secondary", "Harrowfield", "XN4 9GH", "trust-01"),
  school("900105", "Oakstead Junior Academy", "Primary", "Northmere", "XN1 6JK", "trust-01"),
  school("900106", "Meadowgate Special Academy", "Special", "Elderby", "XN2 3LM", "trust-01"),
  school("900107", "Fernley Infant Academy", "Primary", "Wenlow", "XN3 8NP", "trust-01", "Closed"),
  // Castlebrook Academies Trust
  school("900201", "Castlebrook Academy", "Secondary", "Castlebrook", "XC1 5QR", "trust-02"),
  school("900202", "Thornley Vale Primary Academy", "Primary", "Thornley Vale", "XC2 1ST", "trust-02"),
  school("900203", "Ravensmoor Primary Academy", "Primary", "Castlebrook", "XC1 8UV", "trust-02"),
  school("900204", "Castlebrook Sixth Form Academy", "16 plus", "Castlebrook", "XC1 2WX", "trust-02"),
  // Schools outside a trust
  school("900301", "Ashbrook Primary School", "Primary", "Ashbrook", "XA1 3YZ"),
  school("900302", "Linden Hollow Community School", "Secondary", "Linden Hollow", "XA2 6AB"),
  school("900303", "St Aldric's Church of England Primary School", "Primary", "Marlowe Green", "XA3 9CD"),
  school("900304", "Marlowe Green High School", "Secondary", "Marlowe Green", "XA3 4EF"),
  school("900305", "Brackenridge Alternative Provision School", "Alternative provision", "Ashbrook", "XA1 7GH"),
  school("900306", "Riverside School", "Primary", "Linden Hollow", "XA2 4JK"),
];

const TRUSTS: TrustRecord[] = [
  {
    id: "trust-01",
    name: "Northmere Learning Trust",
    companyNumber: "90000001",
    town: "Northmere",
    postcode: "XN1 4AB",
    academies: [],
  },
  {
    id: "trust-02",
    name: "Castlebrook Academies Trust",
    companyNumber: "90000002",
    town: "Castlebrook",
    postcode: "XC1 5QR",
    academies: [],
  },
];

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

function toSite(record: SchoolRecord): Site {
  const site: SchoolRecord = { ...record };
  delete site.trustId;
  return site;
}

function matches(q: string, name: string, postcode: string, id?: string) {
  const n = norm(q);
  return norm(name).includes(n) || norm(postcode).startsWith(n) || (id !== undefined && id === n);
}

/** Search by name, postcode or URN. Returns at most 8 matches. */
export async function searchDirectory(query: string, type: "school" | "trust"): Promise<DirectoryResponse> {
  const q = query.trim().slice(0, 80);
  if (norm(q).length < 3) return { source: SOURCE, matches: [] };

  let found: DirectoryMatch[];
  if (type === "trust") {
    found = TRUSTS.filter((t) => matches(q, t.name, t.postcode, t.companyNumber)).map((t) => ({
      id: t.id,
      name: t.name,
      companyNumber: t.companyNumber,
      town: t.town,
      postcode: t.postcode,
      status: "Open",
      source: "register" as const,
      sites: SCHOOLS.filter((s) => s.trustId === t.id).map(toSite),
    }));
  } else {
    found = SCHOOLS.filter((s) => matches(q, s.name, s.postcode ?? "", s.urn)).map((s) => ({
      ...toSite(s),
      trustName: TRUSTS.find((t) => t.id === s.trustId)?.name,
    }));
  }
  return { source: SOURCE, matches: found.slice(0, 8) };
}
