import { Link, useSearchParams } from "react-router";
import EmptyState from "../components/EmptyState";
import FetchStatus from "../components/FetchStatus";
import { useTimelineData } from "../hooks/useCaseData";
import { getLocationNames } from "../lookups";
import TimelineFilters from "./TimelineFilters";
import TimelineEventItem from "./TimelineEventItem";

// FEATURE: takes the case data, works out what to show (event types, location
// names) and passes it down. How it looks is the job of TimelineFilters and
// TimelineEventItem.
function TimelinePage() {
  const { state, retry } = useTimelineData();

  // Only reads the URL, e.g. /timeline?person=nova-byte. No state, no onChange.
  const [searchParams] = useSearchParams();
  const personId = searchParams.get("person");

  if (state.status !== "ready") {
    return (
      <section className="view active">
        <h2>Investigation Timeline</h2>
        <FetchStatus what="timeline" state={state} onRetry={retry} />
      </section>
    );
  }

  const { timeline, people, locations } = state.data;

  // undefined if there is no ?person=... or no person with this id.
  // Then all events are shown.
  const selectedPerson = people.find((person) => person.id === personId);

  const allEvents = timeline;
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

  if (allEvents.length === 0) {
    return (
      <section className="view active">
        <h2>Investigation Timeline</h2>
        <EmptyState text="There are no timeline events in this case yet." />
      </section>
    );
  }

  return (
    <section className="view active">
      <h2>Investigation Timeline</h2>

      {/* defaultValue only counts when the dropdown first appears. The key makes
          React build new dropdowns when the URL has a different person. */}
      <TimelineFilters
        key={selectedPerson ? selectedPerson.id : "all"}
        people={people}
        locations={locations}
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
            locationNames={getLocationNames(event.locationIds, locations)}
            people={people.filter((person) => event.personIds.includes(person.id))}
          />
        ))}
      </div>
    </section>
  );
}

export default TimelinePage;
