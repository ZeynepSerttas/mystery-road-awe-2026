import type { Evidence } from "../../types";

// The two fields an investigator can change
export type EvidenceChanges = Partial<Pick<Evidence, "status" | "relevance">>;

// All changes so far, one entry per evidence id, e.g. { E04: { status: "flagged" } }
export type AllEvidenceChanges = Record<string, EvidenceChanges>;

// Puts the changes on top of the evidence from the server. Returns a new list
// with a new object for each changed item, nothing is changed in place.
export function applyEvidenceChanges(
  evidence: Evidence[],
  allChanges: AllEvidenceChanges,
): Evidence[] {
  return evidence.map((item) => (allChanges[item.id] ? { ...item, ...allChanges[item.id] } : item));
}
