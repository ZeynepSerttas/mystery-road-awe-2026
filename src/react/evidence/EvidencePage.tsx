import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import type { CaseData } from "../loadCaseData";
import { loadNotes, saveBookmarks, saveNotes } from "../storage";
import EvidenceCard from "./EvidenceCard";
import EvidenceDetail from "./EvidenceDetail";
import EvidenceFilters from "./EvidenceFilters";
import type { FilterField } from "./filterEvidence";

type EvidencePageProps = {
  data: CaseData;
};

function EvidencePage(props: EvidencePageProps) {
  const [bookmarkIds, setBookmarkIds] = useState(props.data.bookmarks);
  const [notes, setNotes] = useState(() => loadNotes());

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
  const openItem = props.data.evidence.find((item) => item.id === evidenceId);

  // Every type once, for the type dropdown
  const types: string[] = [];
  for (const item of props.data.evidence) {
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

  function handleToggleBookmark(id: string) {
    let newIds = [...bookmarkIds, id];
    if (bookmarkIds.includes(id)) {
      newIds = bookmarkIds.filter((bookmarkId) => bookmarkId !== id);
    }
    setBookmarkIds(newIds);
    saveBookmarks(newIds);
  }

  function handleSaveNote(id: string, text: string) {
    const newNotes = { ...notes, [id]: text };
    setNotes(newNotes);
    saveNotes(newNotes);
  }

  return (
    <section className="view active">
      <h2>Evidence Catalogue</h2>

      <EvidenceFilters
        types={types}
        people={props.data.people}
        locations={props.data.locations}
        values={{ search, type, person, location, status, relevance, sort }}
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
        {props.data.evidence.map((item) => (
          <EvidenceCard
            key={item.id}
            item={item}
            isBookmarked={bookmarkIds.includes(item.id)}
            onToggleBookmark={() => handleToggleBookmark(item.id)}
            onOpen={() => navigate("/evidence/" + item.id)}
          />
        ))}
      </div>

      {openItem && (
        <EvidenceDetail
          item={openItem}
          people={props.data.people}
          locations={props.data.locations}
          note={notes[openItem.id] || ""}
          onSaveNote={(text) => handleSaveNote(openItem.id, text)}
        />
      )}
    </section>
  );
}

export default EvidencePage;
