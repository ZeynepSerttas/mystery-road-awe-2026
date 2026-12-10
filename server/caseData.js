// Loads the case data once when the server starts and keeps it in memory.
// Own file without Express, so the WebSocket server in Exercise 7 can import
// the same data.

import { readFileSync } from "node:fs";

// Same files the static version uses
const dataFolder = new URL("../public/data/", import.meta.url);

function readJson(name) {
  return JSON.parse(readFileSync(new URL(name + ".json", dataFolder), "utf8"));
}

// One entry per resource. The name is also the last part of the URL: /api/case
export const caseData = {
  case: readJson("case"),
  evidence: readJson("evidence"),
  people: readJson("people"),
  locations: readJson("locations"),
  timeline: readJson("timeline"),
};

const evidenceIds = new Set(caseData.evidence.map((item) => item.id));

// For Exercise 7: is this id from a message really one of our evidence items?
export function isKnownEvidenceId(id) {
  return evidenceIds.has(id);
}
