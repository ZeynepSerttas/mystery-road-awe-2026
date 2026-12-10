import { Link } from "react-router";
import type { Person, TimelineEvent } from "../../types";
import { certaintyBadgeClass, formatDate } from "../../utils/format";
import Badge from "../components/Badge";

type TimelineEventItemProps = {
  event: TimelineEvent;
  // Already turned into readable text by the page, e.g. "L01 - Robotics Lab"
  locationNames: string[];
  // The people involved in this event
  people: Person[];
};

function TimelineEventItem(props: TimelineEventItemProps) {
  const event = props.event;

  return (
    <div className={"timeline-event certainty-" + event.certainty}>
      <div className="timeline-time">
        {formatDate(event.time)} &middot;{" "}
        <Badge variant={certaintyBadgeClass(event.certainty)}>{event.certainty}</Badge>
      </div>
      <h3>{event.title}</h3>
      <p>{event.description}</p>
      {props.people.length > 0 && (
        <p className="evidence-meta">
          People:{" "}
          {props.people.map((person, index) => (
            <span key={person.id}>
              {index > 0 && ", "}
              <Link to={"/team/people/" + person.id}>{person.name}</Link>
            </span>
          ))}
        </p>
      )}
      {props.locationNames.length > 0 && (
        <p className="evidence-meta">Location: {props.locationNames.join(", ")}</p>
      )}
      {event.evidenceIds.length > 0 && (
        <p className="evidence-meta">Evidence: {event.evidenceIds.join(", ")}</p>
      )}
    </div>
  );
}

export default TimelineEventItem;
