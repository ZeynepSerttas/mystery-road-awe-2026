import type { Evidence, Person } from "../../types";
import { evidenceMentionsPerson } from "../lookups";

// Everything the toolbar above the evidence list can be set to.
// "" means "show all" for the dropdowns.
export type EvidenceFilterValues = {
  search: string;
  type: string;
  person: string;
  location: string;
  status: string;
  relevance: string;
  sort: string;
};

export type FilterField = keyof EvidenceFilterValues;

// Works out the list to show from the full list and the filters. Called on
// every render, the result is never stored in state.
export function filterAndSortEvidence(
  evidence: Evidence[],
  people: Person[],
  values: EvidenceFilterValues,
): Evidence[] {
  const searchTerm = values.search.toLowerCase().trim();
  const person = people.find((p) => p.id === values.person);

  // filter() returns a new array, so sort() below never touches the original
  const results = evidence.filter((item) => {
    const searchText = (item.title + " " + item.summary + " " + item.tags.join(" ")).toLowerCase();
    if (!searchText.includes(searchTerm)) return false;
    if (values.type && item.type.toLowerCase() !== values.type) return false;
    if (person && !evidenceMentionsPerson(item, person)) return false;
    if (values.location && !item.locationIds.includes(values.location)) return false;
    if (values.status && item.status.toLowerCase() !== values.status) return false;
    if (values.relevance && item.relevance.toLowerCase() !== values.relevance) return false;
    return true;
  });

  results.sort((a, b) => {
    if (values.sort === "title-asc") return a.title.localeCompare(b.title);
    if (values.sort === "title-desc") return b.title.localeCompare(a.title);
    const difference = new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime();
    return values.sort === "date-asc" ? difference : -difference;
  });

  return results;
}
