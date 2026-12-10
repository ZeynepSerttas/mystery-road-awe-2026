// THROWAWAY DEMO for Exercise 6, Demo 7. Not part of the real app.
// Open it with /react/#/race-demo. Needs the backend (npm run server).
import { useState } from "react";
import Panel from "../components/Panel";
import { useEvidenceSearch } from "./useEvidenceSearch";

function RaceDemoPage() {
  const [query, setQuery] = useState("");
  const [abortOld, setAbortOld] = useState(false);
  const result = useEvidenceSearch(query, abortOld);

  const isStale = result !== null && result.query !== query;

  return (
    <section className="view active">
      <h2>Request race demo (not part of the app)</h2>
      <p className="hint-text">
        Type "c" and then quickly "ca". "c" takes 3 seconds, "ca" only 1 second.
      </p>
      <div className="toolbar">
        <p>
          <label>
            <input
              type="checkbox"
              checked={abortOld}
              onChange={(event) => setAbortOld(event.target.checked)}
            />{" "}
            cancel old requests (the fix)
          </label>
        </p>
        <input
          type="text"
          aria-label="Search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      {result && (
        <Panel title={"Showing results for: " + result.query}>
          {isStale && (
            <p className="warning-banner">Does not match the search box, which says "{query}"!</p>
          )}
          {result.items.map((item) => (
            <div key={item.id} className="mini-list-item">
              <strong>{item.id}</strong> &mdash; {item.title}
            </div>
          ))}
        </Panel>
      )}
    </section>
  );
}

export default RaceDemoPage;
