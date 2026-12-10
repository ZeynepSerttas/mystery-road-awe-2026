import { useEffect, useState } from "react";
import Panel from "../components/Panel";

// Demo 2: when do effects run? Watch the console while clicking.
function DependencyDemo() {
  const [count, setCount] = useState(0);
  const [view, setView] = useState("people");

  useEffect(() => {
    console.log("no array: runs after every render");
  });

  useEffect(() => {
    console.log("[]: runs after mount");
  }, []);

  useEffect(() => {
    console.log("[view]: runs when view changed, now " + view);
  }, [view]);

  return (
    <Panel title="Demo 2: dependency arrays">
      <p>
        <button type="button" className="btn btn-secondary" onClick={() => setCount(count + 1)}>
          Change count ({count})
        </button>{" "}
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setView(view === "people" ? "locations" : "people")}
        >
          Change view ({view})
        </button>
      </p>
    </Panel>
  );
}

export default DependencyDemo;
