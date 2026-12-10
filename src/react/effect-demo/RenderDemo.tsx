import { useState } from "react";
import Panel from "../components/Panel";

// A variable outside the component
let renderCount = 0;

// Demo 1: a side effect during render
function RenderDemo() {
  const [clicks, setClicks] = useState(0);

  // WRONG on purpose: rendering changes something outside the component.
  // Strict Mode renders twice in development, so this goes up by 2 per click.
  renderCount++;

  // RIGHT: only calculated from state, the result is the same every time
  const doubled = clicks * 2;

  return (
    <Panel title="Demo 1: side effect during render">
      <p>
        <button type="button" className="btn btn-secondary" onClick={() => setClicks(clicks + 1)}>
          Click me
        </button>
      </p>
      <p>Clicks (state): {clicks}</p>
      <p>Clicks times 2 (calculated, always right): {doubled}</p>
      <p>renderCount (variable outside, wrong): {renderCount}</p>
    </Panel>
  );
}

export default RenderDemo;
