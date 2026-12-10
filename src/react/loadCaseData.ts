// Loads the case data. This is the only place that knows where it comes from.

import type { CaseInfo, Evidence, Location, Person, TimelineEvent } from "../types";

export type CaseData = {
  caseInfo: CaseInfo;
  evidence: Evidence[];
  people: Person[];
  locations: Location[];
  timeline: TimelineEvent[];
};

// For testing: options in the page address are passed on to the backend.
//   /react/?delay=2000       everything takes 2 seconds
//   /react/?fail=evidence    loading the evidence fails
//   /react/?empty=evidence   there is no evidence
function getTestOptions(name: string): string {
  const pageOptions = new URLSearchParams(window.location.search);
  const options = new URLSearchParams();
  options.set("delay", pageOptions.get("delay") || "0");
  if (pageOptions.get("fail") === name) options.set("fail", "1");
  if (pageOptions.get("empty") === name) options.set("empty", "1");
  return "?" + options.toString();
}

// In development everything comes from the backend (npm run server). GitHub
// Pages has no backend, so the deployed app reads the static files instead.
function getUrl(name: string): string {
  if (import.meta.env.DEV) {
    return "/api/" + name + getTestOptions(name);
  }
  return import.meta.env.BASE_URL + "data/" + name + ".json";
}

async function fetchJson(name: string, signal: AbortSignal): Promise<unknown> {
  const response = await fetch(getUrl(name), { signal });
  if (!response.ok) {
    throw new Error("The server answered with error " + response.status + " for " + name + ".");
  }
  return response.json();
}

export async function loadCaseData(signal: AbortSignal): Promise<CaseData> {
  // All five at the same time, waits until the last one is there
  const [caseInfo, evidence, people, locations, timeline] = await Promise.all([
    fetchJson("case", signal),
    fetchJson("evidence", signal),
    fetchJson("people", signal),
    fetchJson("locations", signal),
    fetchJson("timeline", signal),
  ]);

  // The "as" casts trust that the data has the shapes from types.ts.
  // Nothing checks this at runtime.
  return {
    caseInfo: caseInfo as CaseInfo,
    evidence: evidence as Evidence[],
    people: people as Person[],
    locations: locations as Location[],
    timeline: timeline as TimelineEvent[],
  };
}

// Only for the race demo: search on the server, with an artificial delay
export async function searchEvidence(
  query: string,
  delay: number,
  signal: AbortSignal,
): Promise<Evidence[]> {
  const params = new URLSearchParams({ q: query, delay: String(delay) });
  const response = await fetch("/api/evidence?" + params.toString(), { signal });
  if (!response.ok) {
    throw new Error("The server answered with error " + response.status + " for the search.");
  }
  return (await response.json()) as Evidence[];
}
