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
  const events = props.data.timeline;

  // Every event type once, for the type dropdown
  const eventTypes: string[] = [];
  for (const event of events) {
    if (!eventTypes.includes(event.type)) {
      eventTypes.push(event.type);
    }
  }

  return (
    <section className="view active">
      <h2>Investigation Timeline</h2>

      <TimelineFilters
        people={props.data.people}
        locations={props.data.locations}
        eventTypes={eventTypes}
      />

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
