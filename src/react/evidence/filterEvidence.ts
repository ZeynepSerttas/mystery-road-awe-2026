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
