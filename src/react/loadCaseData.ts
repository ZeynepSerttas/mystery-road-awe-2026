// Loads the case data. This is the only place that knows where it comes from.

import type { CaseInfo, Evidence, Location, Person, TimelineEvent } from "../types";

export type CaseData = {
  caseInfo: CaseInfo;
  evidence: Evidence[];
  people: Person[];
  locations: Location[];
  timeline: TimelineEvent[];
};

// In development everything comes from the backend (npm run server). GitHub
// Pages has no backend, so the deployed app reads the static files instead.
function getUrl(name: string): string {
  if (import.meta.env.DEV) {
    return "/api/" + name;
  }
  return import.meta.env.BASE_URL + "data/" + name + ".json";
}

async function fetchJson(name: string): Promise<unknown> {
  const response = await fetch(getUrl(name));
  if (!response.ok) {
    throw new Error("Could not load " + name + " (error " + response.status + ")");
  }
  return response.json();
}

export async function loadCaseData(): Promise<CaseData> {
  // All five at the same time, waits until the last one is there
  const [caseInfo, evidence, people, locations, timeline] = await Promise.all([
    fetchJson("case"),
    fetchJson("evidence"),
    fetchJson("people"),
    fetchJson("locations"),
    fetchJson("timeline"),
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
