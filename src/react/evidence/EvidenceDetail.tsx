import { Link } from "react-router";
import type { Evidence, Location, Person } from "../../types";
import { formatDate } from "../../utils/format";
import { evidenceMentionsPerson, getLocationNames } from "../lookups";
import NoteEditor from "./NoteEditor";

type EvidenceDetailProps = {
  item: Evidence;
  people: Person[];
  locations: Location[];
  note: string;
  onSaveNote: (text: string) => void;
};

// Opens on top of the list as a box, because the URL is /evidence/<id>
function EvidenceDetail(props: EvidenceDetailProps) {
  const item = props.item;
  const relatedPeople = props.people.filter((person) => evidenceMentionsPerson(item, person));
  const locationNames = getLocationNames(item.locationIds, props.locations);

  return (
    <div className="modal-backdrop">
      <div className="modal-box evidence-detail">
        <div className="evidence-detail-header">
          <div>
            <h2>{item.title}</h2>
            <div className="evidence-meta">
              {item.id} &middot; {item.type} &middot; {formatDate(item.timestamp)}
            </div>
          </div>
          <Link to="/evidence" className="btn btn-secondary btn-small">
            Close
          </Link>
        </div>

        {item.tags.includes("critical") && (
          <div className="warning-banner">This item is tagged as critical evidence.</div>
        )}

        <div className="detail-field">
          <strong>Summary</strong>
          {item.summary}
        </div>
        <div className="evidence-detail-content">{item.content}</div>
        <div className="detail-field">
          <strong>Related people</strong>
          {relatedPeople.map((person) => person.name).join(", ")}
        </div>
        <div className="detail-field">
          <strong>Related locations</strong>
          {locationNames.join(", ")}
        </div>
        <div className="detail-field">
          <strong>Tags</strong>
          {item.tags.map((tag) => (
            <span key={tag} className="tag-chip">
              {tag}
            </span>
          ))}
        </div>

        {/* The key gives every evidence item its own editor with its own text */}
        <NoteEditor key={item.id} savedNote={props.note} onSave={props.onSaveNote} />
      </div>
    </div>
  );
}

export default EvidenceDetail;
