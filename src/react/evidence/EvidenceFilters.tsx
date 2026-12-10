import type { Location, Person } from "../../types";
import type { EvidenceFilterValues, FilterAction } from "./filterEvidence";

type EvidenceFiltersProps = {
  types: string[];
  people: Person[];
  locations: Location[];
  values: EvidenceFilterValues;
  dispatch: (action: FilterAction) => void;
};

// The toolbar above the evidence list. All inputs are controlled: they show
// what is in props.values and report every change as an action.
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
          onChange={(event) =>
            props.dispatch({ type: "SET_FILTER", field: "search", value: event.target.value })
          }
        />
        <select
          aria-label="Filter by type"
          value={props.values.type}
          onChange={(event) =>
            props.dispatch({ type: "SET_FILTER", field: "type", value: event.target.value })
          }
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
          onChange={(event) =>
            props.dispatch({ type: "SET_FILTER", field: "person", value: event.target.value })
          }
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
          onChange={(event) =>
            props.dispatch({ type: "SET_FILTER", field: "location", value: event.target.value })
          }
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
          onChange={(event) =>
            props.dispatch({ type: "SET_FILTER", field: "status", value: event.target.value })
          }
        >
          <option value="">All statuses</option>
          <option value="unreviewed">Unreviewed</option>
          <option value="reviewed">Reviewed</option>
          <option value="flagged">Flagged</option>
        </select>
        <select
          aria-label="Filter by relevance"
          value={props.values.relevance}
          onChange={(event) =>
            props.dispatch({ type: "SET_FILTER", field: "relevance", value: event.target.value })
          }
        >
          <option value="">All relevance</option>
          <option value="unknown">Unknown</option>
          <option value="relevant">Relevant</option>
          <option value="irrelevant">Irrelevant</option>
        </select>
        <select
          aria-label="Sort evidence"
          value={props.values.sort}
          onChange={(event) => props.dispatch({ type: "SET_SORT", value: event.target.value })}
        >
          <option value="date-desc">Newest first</option>
          <option value="date-asc">Oldest first</option>
          <option value="title-asc">Title (A–Z)</option>
          <option value="title-desc">Title (Z–A)</option>
        </select>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => props.dispatch({ type: "CLEAR_FILTERS" })}
        >
          Clear filters
        </button>
      </div>
    </div>
  );
}

export default EvidenceFilters;
