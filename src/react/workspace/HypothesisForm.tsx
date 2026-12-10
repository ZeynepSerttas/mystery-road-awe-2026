import { useState } from "react";
import type { FormEvent } from "react";
import type { Evidence, Person } from "../../types";
import { loadHypothesis, saveHypothesis } from "../storage";
import type { HypothesisDraft } from "../storage";

type HypothesisFormProps = {
  people: Person[];
  evidence: Evidence[];
};

function HypothesisForm(props: HypothesisFormProps) {
  // One object for the whole form, because it is also loaded and saved as a whole
  const [draft, setDraft] = useState(() => loadHypothesis());
  const [message, setMessage] = useState("");

  // Takes only the changed fields, e.g. updateDraft({ nature: "unclear" })
  function updateDraft(changes: Partial<HypothesisDraft>) {
    setDraft({ ...draft, ...changes });
    setMessage("");
  }

  function handleSubmit(event: FormEvent) {
    // A form normally reloads the page when it is submitted
    event.preventDefault();
    const worked = saveHypothesis(draft);
    setMessage(worked ? "Saved" : "Could not be saved in this browser");
  }

  return (
    <div className="hypothesis-card">
      <h3>Hypothesis Draft</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <label htmlFor="hypSuspect">Suspected responsible person</label>
          <select
            id="hypSuspect"
            value={draft.suspectId}
            onChange={(event) => updateDraft({ suspectId: event.target.value })}
          >
            <option value="">Select a person…</option>
            {props.people.map((person) => (
              <option key={person.id} value={person.id}>
                {person.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-row">
          <label htmlFor="hypNature">Accidental or deliberate incident</label>
          <select
            id="hypNature"
            value={draft.nature}
            onChange={(event) => updateDraft({ nature: event.target.value })}
          >
            <option value="">Select…</option>
            <option value="accidental">Accidental</option>
            <option value="deliberate">Deliberate</option>
            <option value="unclear">Unclear</option>
          </select>
        </div>

        <div className="form-row">
          <label htmlFor="hypEvidence">Selected supporting evidence</label>
          <select
            id="hypEvidence"
            multiple
            size={6}
            value={draft.evidenceIds}
            onChange={(event) => {
              const selected = Array.from(event.target.selectedOptions);
              updateDraft({ evidenceIds: selected.map((option) => option.value) });
            }}
          >
            {props.evidence.map((item) => (
              <option key={item.id} value={item.id}>
                {item.id} - {item.title}
              </option>
            ))}
          </select>
        </div>

        <div className="form-row">
          <label htmlFor="hypConfidence">Confidence (0–100)</label>
          <input
            type="range"
            id="hypConfidence"
            value={draft.confidence}
            onChange={(event) => updateDraft({ confidence: event.target.value })}
            min="0"
            max="100"
          />
          <output>{draft.confidence}</output>
        </div>

        <div className="form-row">
          <label htmlFor="hypExplanation">Written explanation</label>
          <textarea
            id="hypExplanation"
            value={draft.explanation}
            onChange={(event) => updateDraft({ explanation: event.target.value })}
            rows={4}
            placeholder="Explain your reasoning…"
          />
        </div>

        <div className="form-row">
          <label htmlFor="hypAlternative">Alternative explanation</label>
          <textarea
            id="hypAlternative"
            value={draft.alternative}
            onChange={(event) => updateDraft({ alternative: event.target.value })}
            rows={3}
            placeholder="What else could explain the evidence?"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Save hypothesis draft
          </button>
          {message && <span className="saved-msg">{message}</span>}
        </div>
      </form>
    </div>
  );
}

export default HypothesisForm;
