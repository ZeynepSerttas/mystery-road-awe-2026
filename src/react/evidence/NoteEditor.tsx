import { useState } from "react";
import type { FormEvent } from "react";

type NoteEditorProps = {
  savedNote: string;
  onSave: (text: string) => void;
};

function NoteEditor(props: NoteEditorProps) {
  // What is being typed. Only becomes the real note when "Save note" is clicked.
  const [draft, setDraft] = useState(props.savedNote);

  function handleSubmit(event: FormEvent) {
    // A form normally reloads the page when it is submitted
    event.preventDefault();
    props.onSave(draft);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="detail-field">
        <strong>Investigator note</strong>
        <textarea
          className="note-textarea"
          rows={3}
          placeholder="Add a private note about this evidence..."
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <button type="submit" className="btn btn-primary btn-small">
          Save note
        </button>
      </div>
      <div className="detail-field">
        <strong>Note preview</strong>
        <div>{props.savedNote}</div>
      </div>
    </form>
  );
}

export default NoteEditor;
