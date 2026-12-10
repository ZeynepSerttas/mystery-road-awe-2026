import type { Location, Person } from "../../types";
import type { EvidenceFilterValues, FilterField } from "./filterEvidence";

type EvidenceFiltersProps = {
  types: string[];
  people: Person[];
  locations: Location[];
  values: EvidenceFilterValues;
  onChange: (field: FilterField, value: string) => void;
  onClear: () => void;
};

// The toolbar above the evidence list. All inputs are controlled: they show
// what is in props.values and report every change with props.onChange.
function EvidenceFilters(props: EvidenceFiltersProps) {
  return (
    <div className="toolbar">
      <div className="toolbar-row">
        <input
          type="text"
          aria-label="Search evidence"
          placeholder="Search evidence by title, summary, or tag…"
          autoComplete="off"
          value={props.values.search}
          onChange={(event) => props.onChange("search", event.target.value)}
        />
        <select
          aria-label="Filter by type"
          value={props.values.type}
          onChange={(event) => props.onChange("type", event.target.value)}
        >
          <option value="">All types</option>
          {props.types.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        <select
          aria-label="Filter by person"
          value={props.values.person}
          onChange={(event) => props.onChange("person", event.target.value)}
        >
          <option value="">All people</option>
          {props.people.map((person) => (
            <option key={person.id} value={person.id}>
              {person.name}
            </option>
          ))}
        </select>
        <select
          aria-label="Filter by location"
          value={props.values.location}
          onChange={(event) => props.onChange("location", event.target.value)}
        >
          <option value="">All locations</option>
          {props.locations.map((location) => (
            <option key={location.id} value={location.id}>
              {location.id} - {location.name}
            </option>
          ))}
        </select>
      </div>
      <div className="toolbar-row">
        <select
          aria-label="Filter by status"
          value={props.values.status}
          onChange={(event) => props.onChange("status", event.target.value)}
        >
          <option value="">All statuses</option>
          <option value="unreviewed">Unreviewed</option>
          <option value="reviewed">Reviewed</option>
          <option value="flagged">Flagged</option>
        </select>
        <select
          aria-label="Filter by relevance"
          value={props.values.relevance}
          onChange={(event) => props.onChange("relevance", event.target.value)}
        >
          <option value="">All relevance</option>
          <option value="unknown">Unknown</option>
          <option value="relevant">Relevant</option>
          <option value="irrelevant">Irrelevant</option>
        </select>
        <select
          aria-label="Sort evidence"
          value={props.values.sort}
          onChange={(event) => props.onChange("sort", event.target.value)}
        >
          <option value="date-desc">Newest first</option>
          <option value="date-asc">Oldest first</option>
          <option value="title-asc">Title (A–Z)</option>
          <option value="title-desc">Title (Z–A)</option>
        </select>
        <button type="button" className="btn btn-secondary" onClick={props.onClear}>
          Clear filters
        </button>
      </div>
    </div>
  );
}

export default EvidenceFilters;
