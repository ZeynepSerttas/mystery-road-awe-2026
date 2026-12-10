import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import type { CaseData } from "../loadCaseData";
import { loadNotes, saveBookmarks, saveNotes } from "../storage";
import EvidenceCard from "./EvidenceCard";
import EvidenceDetail from "./EvidenceDetail";
import EvidenceFilters from "./EvidenceFilters";

type EvidencePageProps = {
  data: CaseData;
};

function EvidencePage(props: EvidencePageProps) {
  const [bookmarkIds, setBookmarkIds] = useState(props.data.bookmarks);
  const [notes, setNotes] = useState(() => loadNotes());

  const navigate = useNavigate();
  // /evidence -> undefined, /evidence/E04 -> "E04", then the details are open
  const { evidenceId } = useParams();
  const openItem = props.data.evidence.find((item) => item.id === evidenceId);

  // Every type once, for the type dropdown
  const types: string[] = [];
  for (const item of props.data.evidence) {
    const type = item.type.toLowerCase();
    if (!types.includes(type)) {
      types.push(type);
    }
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

      <EvidenceFilters types={types} people={props.data.people} locations={props.data.locations} />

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
