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

// The sort order is not a filter, it has its own action
export type FilterField = Exclude<keyof EvidenceFilterValues, "sort">;

export const initialFilters: EvidenceFilterValues = {
  search: "",
  type: "",
  person: "",
  location: "",
  status: "",
  relevance: "",
  sort: "date-desc",
};

// Everything that can happen to the filters
export type FilterAction =
  | { type: "SET_FILTER"; field: FilterField; value: string }
  | { type: "SET_SORT"; value: string }
  | { type: "CLEAR_FILTERS" };

// Gets the old filters and an action, returns the new filters
export function filterReducer(
  filters: EvidenceFilterValues,
  action: FilterAction,
): EvidenceFilterValues {
  switch (action.type) {
    case "SET_FILTER":
      return { ...filters, [action.field]: action.value };
    case "SET_SORT":
      return { ...filters, sort: action.value };
    case "CLEAR_FILTERS":
      // The sort order stays, like in the vanilla app
      return { ...initialFilters, sort: filters.sort };
  }
}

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
