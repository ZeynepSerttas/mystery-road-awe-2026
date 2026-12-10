// The API layer: the only file that calls fetch and knows the URLs.
// It knows nothing about React.

import type { CaseInfo, Evidence, Location, Person, TimelineEvent } from "../../types";

// The server answered, but with an error (e.g. 404 or 500)
export class HttpError extends Error {
  status: number;

  constructor(status: number, name: string) {
    super("The server answered with error " + status + " for " + name + ".");
    this.status = status;
  }
}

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

// The "as T" trusts that the data has the shape from types.ts.
// Nothing checks this at runtime.
async function getJson<T>(url: string, name: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new HttpError(response.status, name);
  }
  return (await response.json()) as T;
}

export function getCase(signal: AbortSignal) {
  return getJson<CaseInfo>(getUrl("case"), "case", signal);
}

export function getEvidence(signal: AbortSignal) {
  return getJson<Evidence[]>(getUrl("evidence"), "evidence", signal);
}

export function getPeople(signal: AbortSignal) {
  return getJson<Person[]>(getUrl("people"), "people", signal);
}

export function getLocations(signal: AbortSignal) {
  return getJson<Location[]>(getUrl("locations"), "locations", signal);
}

export function getTimeline(signal: AbortSignal) {
  return getJson<TimelineEvent[]>(getUrl("timeline"), "timeline", signal);
}

// Only for the race demo: search on the server, with an artificial delay
export function searchEvidence(query: string, delay: number, signal: AbortSignal) {
  const params = new URLSearchParams({ q: query, delay: String(delay) });
  return getJson<Evidence[]>("/api/evidence?" + params.toString(), "search", signal);
}
