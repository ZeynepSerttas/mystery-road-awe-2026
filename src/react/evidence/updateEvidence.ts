import type { Evidence } from "../../types";

// The two fields an investigator can change
export type EvidenceChanges = Partial<Pick<Evidence, "status" | "relevance">>;

// Returns a new list with a new object for the changed item. All other items
// stay the same objects. Nothing is changed in place.
export function updateEvidence(
  evidence: Evidence[],
  id: string,
  changes: EvidenceChanges,
): Evidence[] {
  return evidence.map((item) => (item.id === id ? { ...item, ...changes } : item));
}
