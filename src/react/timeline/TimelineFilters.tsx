import type { Location, Person } from "../../types";

type TimelineFiltersProps = {
  people: Person[];
  locations: Location[];
  eventTypes: string[];
  // Which person is preselected, "" means all people
  initialPersonId: string;
};

// PRESENTATIONAL: only draws the dropdowns from its props. It does not know
// where the options come from.
// The dropdowns have no onChange yet, so changing them does not filter
// anything. Only the URL does, e.g. /timeline?person=nova-byte.
function TimelineFilters(props: TimelineFiltersProps) {
  return (
    <div className="toolbar">
      <div className="toolbar-row">
        <label htmlFor="timelineOrder" className="visually-hidden">
          Order
        </label>
        <select id="timelineOrder" defaultValue="asc">
          <option value="asc">Oldest first</option>
          <option value="desc">Newest first</option>
        </select>

        <label htmlFor="timelinePersonFilter" className="visually-hidden">
          Filter by person
        </label>
        <select id="timelinePersonFilter" defaultValue={props.initialPersonId}>
          <option value="">All people</option>
          {props.people.map((person) => (
            <option key={person.id} value={person.id}>
              {person.name}
            </option>
          ))}
        </select>

        <label htmlFor="timelineLocationFilter" className="visually-hidden">
          Filter by location
        </label>
        <select id="timelineLocationFilter" defaultValue="">
          <option value="">All locations</option>
          {props.locations.map((location) => (
            <option key={location.id} value={location.id}>
              {location.id}
            </option>
          ))}
        </select>

        <label htmlFor="timelineTypeFilter" className="visually-hidden">
          Filter by event type
        </label>
        <select id="timelineTypeFilter" defaultValue="">
          <option value="">All event types</option>
          {props.eventTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default TimelineFilters;
