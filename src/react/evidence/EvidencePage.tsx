import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import type { CaseData } from "../loadCaseData";
import type { Notes } from "../storage";
import EvidenceCard from "./EvidenceCard";
import EvidenceDetail from "./EvidenceDetail";
import EvidenceFilters from "./EvidenceFilters";
import { filterAndSortEvidence } from "./filterEvidence";
import type { FilterField } from "./filterEvidence";
import type { EvidenceChanges } from "./updateEvidence";

type EvidencePageProps = {
  data: CaseData;
  bookmarkIds: readonly string[];
  notes: Notes;
  onToggleBookmark: (id: string) => void;
  onChangeEvidence: (id: string, changes: EvidenceChanges) => void;
  onSaveNote: (id: string, text: string) => void;
};

function EvidencePage(props: EvidencePageProps) {
  const evidence = props.data.evidence;

  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [person, setPerson] = useState("");
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState("");
  const [relevance, setRelevance] = useState("");
  const [sort, setSort] = useState("date-desc");

  const navigate = useNavigate();
  // /evidence -> undefined, /evidence/E04 -> "E04", then the details are open
  const { evidenceId } = useParams();
  const openItem = evidence.find((item) => item.id === evidenceId);

  // Derived: calculated fresh on every render, not stored in state
  const filters = { search, type, person, location, status, relevance, sort };
  const visibleEvidence = filterAndSortEvidence(evidence, props.data.people, filters);

  // Every type once, for the type dropdown
  const types: string[] = [];
  for (const item of evidence) {
    const itemType = item.type.toLowerCase();
    if (!types.includes(itemType)) {
      types.push(itemType);
    }
  }

  function handleFilterChange(field: FilterField, value: string) {
    if (field === "search") setSearch(value);
    if (field === "type") setType(value);
    if (field === "person") setPerson(value);
    if (field === "location") setLocation(value);
    if (field === "status") setStatus(value);
    if (field === "relevance") setRelevance(value);
    if (field === "sort") setSort(value);
  }

  // The sort order stays, like in the vanilla app
  function handleClearFilters() {
    setSearch("");
    setType("");
    setPerson("");
    setLocation("");
    setStatus("");
    setRelevance("");
  }

  return (
    <section className="view active">
      <h2>Evidence Catalogue</h2>

      <EvidenceFilters
        types={types}
        people={props.data.people}
        locations={props.data.locations}
        values={filters}
        onChange={handleFilterChange}
        onClear={handleClearFilters}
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
          <EvidenceCard
            key={item.id}
            item={item}
            isBookmarked={props.bookmarkIds.includes(item.id)}
            onToggleBookmark={() => props.onToggleBookmark(item.id)}
            onOpen={() => navigate("/evidence/" + item.id)}
          />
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
