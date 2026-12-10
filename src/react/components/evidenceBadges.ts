import type { BadgeVariant } from "./Badge";

// Which badge colour fits which evidence value.
// The data mixes "Reviewed" and "reviewed", so compare in lower case.

export function getStatusVariant(status: string): BadgeVariant {
  const lowerStatus = status.toLowerCase();
  if (lowerStatus === "reviewed") return "reviewed";
  if (lowerStatus === "flagged") return "flagged";
  return "unreviewed";
}

export function getRelevanceVariant(relevance: string): BadgeVariant {
  return relevance.toLowerCase() === "relevant" ? "relevant" : "unreviewed";
}
