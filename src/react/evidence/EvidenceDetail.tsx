import { useEffect } from "react";
import { Link, useNavigate } from "react-router";
import type { Evidence, Location, Person } from "../../types";
import { formatDate } from "../../utils/format";
import { evidenceMentionsPerson, getLocationNames } from "../lookups";
import NoteEditor from "./NoteEditor";
import type { EvidenceChanges } from "./updateEvidence";

type EvidenceDetailProps = {
  item: Evidence;
  people: Person[];
  locations: Location[];
  note: string;
  onChange: (changes: EvidenceChanges) => void;
  onSaveNote: (text: string) => void;
};

// Opens on top of the list as a box, because the URL is /evidence/<id>
function EvidenceDetail(props: EvidenceDetailProps) {
  const item = props.item;
  const navigate = useNavigate();

  // Escape closes the details. Without the cleanup, every opened item would
  // leave its listener behind, and Escape would still react on other pages.
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        navigate("/evidence");
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [navigate]);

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

        {/* toLowerCase because the data mixes "Reviewed" and "reviewed" */}
        <div className="detail-field">
          <strong>Review status</strong>
          <select
            aria-label="Review status"
            value={item.status.toLowerCase()}
            onChange={(event) => props.onChange({ status: event.target.value })}
          >
            <option value="unreviewed">Unreviewed</option>
            <option value="reviewed">Reviewed</option>
            <option value="flagged">Flagged</option>
          </select>
        </div>
        <div className="detail-field">
          <strong>Relevance</strong>
          <select
            aria-label="Relevance"
            value={item.relevance.toLowerCase()}
            onChange={(event) => props.onChange({ relevance: event.target.value })}
          >
            <option value="unknown">Unknown</option>
            <option value="relevant">Relevant</option>
            <option value="irrelevant">Irrelevant</option>
          </select>
        </div>

        {/* The key gives every evidence item its own editor with its own text */}
        <NoteEditor key={item.id} savedNote={props.note} onSave={props.onSaveNote} />
      </div>
    </div>
  );
}

export default EvidenceDetail;
