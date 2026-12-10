import { useReducer } from "react";
import { Link, useNavigate, useParams } from "react-router";
import EmptyState from "../components/EmptyState";
import type { CaseData } from "../loadCaseData";
import type { Notes } from "../storage";
import EvidenceCard from "./EvidenceCard";
import EvidenceDetail from "./EvidenceDetail";
import EvidenceFilters from "./EvidenceFilters";
import { filterAndSortEvidence, filterReducer, initialFilters } from "./filterEvidence";
import type { EvidenceChanges } from "./updateEvidence";

type EvidencePageProps = {
  data: CaseData;
  notes: Notes;
  onChangeEvidence: (id: string, changes: EvidenceChanges) => void;
  onSaveNote: (id: string, text: string) => void;
};

function EvidencePage(props: EvidencePageProps) {
  const evidence = props.data.evidence;

  const [filters, dispatch] = useReducer(filterReducer, initialFilters);

  const navigate = useNavigate();
  // /evidence -> undefined, /evidence/E04 -> "E04", then the details are open
  const { evidenceId } = useParams();
  const openItem = evidence.find((item) => item.id === evidenceId);

  // Derived: calculated fresh on every render, not stored in state
  const visibleEvidence = filterAndSortEvidence(evidence, props.data.people, filters);

  // Every type once, for the type dropdown
  const types: string[] = [];
  for (const item of evidence) {
    const itemType = item.type.toLowerCase();
    if (!types.includes(itemType)) {
      types.push(itemType);
    }
  }

  if (evidence.length === 0) {
    return (
      <section className="view active">
        <h2>Evidence Catalogue</h2>
        <EmptyState text="There is no evidence in this case yet." />
      </section>
    );
  }

  return (
    <section className="view active">
      <h2>Evidence Catalogue</h2>

      <EvidenceFilters
        types={types}
        people={props.data.people}
        locations={props.data.locations}
        values={filters}
        dispatch={dispatch}
      />

      {evidenceId && !openItem && (
        <p>
          There is no evidence with the id &ldquo;{evidenceId}&rdquo;.{" "}
          <Link to="/evidence">Show all evidence</Link>
        </p>
      )}

      <div className="evidence-grid">
        {visibleEvidence.length === 0 && <p>No evidence matches the current filters.</p>}
        {visibleEvidence.map((item) => (
          <EvidenceCard key={item.id} item={item} onOpen={() => navigate("/evidence/" + item.id)} />
        ))}
      </div>

      {openItem && (
        <EvidenceDetail
          item={openItem}
          people={props.data.people}
          locations={props.data.locations}
          note={props.notes[openItem.id] || ""}
          onChange={(changes) => props.onChangeEvidence(openItem.id, changes)}
          onSaveNote={(text) => props.onSaveNote(openItem.id, text)}
        />
      )}
    </section>
  );
}

export default EvidencePage;
