import type { Evidence } from "../../types";
import type { Notes } from "../storage";

type NotesListProps = {
  evidence: Evidence[];
  notes: Notes;
};

function NotesList(props: NotesListProps) {
  const itemsWithNote = props.evidence.filter((item) => props.notes[item.id]);

  return (
    <div className="notes-list">
      {itemsWithNote.length === 0 && (
        <p>No notes yet. Add one from an evidence item's detail view.</p>
      )}
      {itemsWithNote.map((item) => (
        <div key={item.id} className="mini-list-item">
          <strong>{item.id}</strong> &mdash; {item.title}
          <div>{props.notes[item.id]}</div>
        </div>
      ))}
    </div>
  );
}

export default NotesList;
