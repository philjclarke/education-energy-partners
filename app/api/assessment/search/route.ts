import { searchDirectory } from "@/lib/assessment/directory";

/**
 * School and trust lookup for the assessment: /api/assessment/search?type=school|trust&q=...
 * The query is an organisation name, postcode or URN, never personal data.
 */
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const type = params.get("type") === "trust" ? "trust" : "school";
  const q = params.get("q") ?? "";
  try {
    const result = await searchDirectory(q, type);
    return Response.json(result, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ error: "Lookup unavailable" }, { status: 503 });
  }
}
