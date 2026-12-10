import { Link, useSearchParams } from "react-router";
import type { Location } from "../../types";
import type { CaseData } from "../loadCaseData";
import TimelineFilters from "./TimelineFilters";
import TimelineEventItem from "./TimelineEventItem";

type TimelinePageProps = {
  data: CaseData;
};

// Turns location ids into readable text, e.g. "L01 - Robotics Lab".
// If an id is unknown, just show the id.
function getLocationNames(locationIds: string[], locations: Location[]): string[] {
  const names: string[] = [];
  for (const id of locationIds) {
    const location = locations.find((loc) => loc.id === id);
    if (location) {
      names.push(location.id + " - " + location.name);
    } else {
      names.push(id);
    }
  }
  return names;
}

// FEATURE: takes the case data, works out what to show (event types, location
// names) and passes it down. How it looks is the job of TimelineFilters and
// TimelineEventItem.
function TimelinePage(props: TimelinePageProps) {
  // Only reads the URL, e.g. /timeline?person=nova-byte. No state, no onChange.
  const [searchParams] = useSearchParams();
  const personId = searchParams.get("person");

  // undefined if there is no ?person=... or no person with this id.
  // Then all events are shown.
  const selectedPerson = props.data.people.find((person) => person.id === personId);

  const allEvents = props.data.timeline;
  let events = allEvents;
  if (selectedPerson) {
    events = allEvents.filter((event) => event.personIds.includes(selectedPerson.id));
  }

  // Every event type once, for the type dropdown
  const eventTypes: string[] = [];
  for (const event of allEvents) {
    if (!eventTypes.includes(event.type)) {
      eventTypes.push(event.type);
    }
  }

  return (
    <section className="view active">
      <h2>Investigation Timeline</h2>

      {/* defaultValue only counts when the dropdown first appears. The key makes
          React build new dropdowns when the URL has a different person. */}
      <TimelineFilters
        key={selectedPerson ? selectedPerson.id : "all"}
        people={props.data.people}
        locations={props.data.locations}
        eventTypes={eventTypes}
        initialPersonId={selectedPerson ? selectedPerson.id : ""}
      />

      {selectedPerson && (
        <p className="hint-text">
          Only events with {selectedPerson.name}. <Link to="/timeline">Show all events</Link>
        </p>
      )}

      {/* timeline.json is already sorted oldest first, which matches "Oldest first" */}
      <div className="timeline-container">
        {events.length === 0 && <p>No timeline events match the current filters.</p>}
        {events.map((event) => (
          <TimelineEventItem
            key={event.id}
            event={event}
            locationNames={getLocationNames(event.locationIds, props.data.locations)}
            people={props.data.people.filter((person) => event.personIds.includes(person.id))}
          />
        ))}
      </div>
    </section>
  );
}

export default TimelinePage;
