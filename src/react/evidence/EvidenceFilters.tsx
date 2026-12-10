import type { Location, Person } from "../../types";

type EvidenceFiltersProps = {
  types: string[];
  people: Person[];
  locations: Location[];
};

// The toolbar above the evidence list
function EvidenceFilters(props: EvidenceFiltersProps) {
  return (
    <div className="toolbar">
      <div className="toolbar-row">
        <input
          type="text"
          aria-label="Search evidence"
          placeholder="Search evidence by title, summary, or tag…"
          autoComplete="off"
        />
        <select aria-label="Filter by type">
          <option value="">All types</option>
          {props.types.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        <select aria-label="Filter by person">
          <option value="">All people</option>
          {props.people.map((person) => (
            <option key={person.id} value={person.id}>
              {person.name}
            </option>
          ))}
        </select>
        <select aria-label="Filter by location">
          <option value="">All locations</option>
          {props.locations.map((location) => (
            <option key={location.id} value={location.id}>
              {location.id} - {location.name}
            </option>
          ))}
        </select>
      </div>
      <div className="toolbar-row">
        <select aria-label="Filter by status">
          <option value="">All statuses</option>
          <option value="unreviewed">Unreviewed</option>
          <option value="reviewed">Reviewed</option>
          <option value="flagged">Flagged</option>
        </select>
        <select aria-label="Filter by relevance">
          <option value="">All relevance</option>
          <option value="unknown">Unknown</option>
          <option value="relevant">Relevant</option>
          <option value="irrelevant">Irrelevant</option>
        </select>
        <select aria-label="Sort evidence">
          <option value="date-desc">Newest first</option>
          <option value="date-asc">Oldest first</option>
          <option value="title-asc">Title (A–Z)</option>
          <option value="title-desc">Title (Z–A)</option>
        </select>
        <button type="button" className="btn btn-secondary">
          Clear filters
        </button>
      </div>
    </div>
  );
}

export default EvidenceFilters;
