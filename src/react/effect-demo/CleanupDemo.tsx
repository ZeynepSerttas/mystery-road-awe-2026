import { useEffect, useState } from "react";
import Panel from "../components/Panel";

type TickerProps = {
  seconds: number;
  withCleanup: boolean;
};

// Logs something every few seconds as long as it is on the page
function Ticker(props: TickerProps) {
  const { seconds, withCleanup } = props;

  useEffect(() => {
    console.log("setup: tick every " + seconds + " s");
    const timerId = setInterval(() => console.log("tick (" + seconds + " s)"), seconds * 1000);

    if (!withCleanup) {
      // WRONG on purpose: the timer is never stopped
      return;
    }

    return () => {
      console.log("cleanup: stopped the timer with " + seconds + " s");
      clearInterval(timerId);
    };
  }, [seconds, withCleanup]);

  return <p>Ticking every {seconds} s, see console</p>;
}

// Demo 3: what cleanup does. Watch the console.
function CleanupDemo() {
  const [isShown, setIsShown] = useState(false);
  const [seconds, setSeconds] = useState(1);
  const [withCleanup, setWithCleanup] = useState(true);

  return (
    <Panel title="Demo 3: cleanup">
      <p>
        <label>
          <input
            type="checkbox"
            checked={withCleanup}
            disabled={isShown}
            onChange={(event) => setWithCleanup(event.target.checked)}
          />{" "}
          with cleanup
        </label>
      </p>
      <p>
        <button type="button" className="btn btn-secondary" onClick={() => setIsShown(!isShown)}>
          {isShown ? "Unmount ticker" : "Mount ticker"}
        </button>{" "}
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setSeconds(seconds === 1 ? 2 : 1)}
        >
          Change dependency ({seconds} s)
        </button>
      </p>
      {isShown && <Ticker seconds={seconds} withCleanup={withCleanup} />}
    </Panel>
  );
}

export default CleanupDemo;
