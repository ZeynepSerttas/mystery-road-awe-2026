import { useBookmarks } from "../bookmarks/BookmarksContext";
import Panel from "../components/Panel";

// Who is in the Workspace right now. The list always comes from the server.
function PresencePanel() {
  const { status, myName, names } = useBookmarks();

  // GitHub Pages has no server, so nobody else can be here
  if (status === "local") return null;

  return (
    <Panel title="Connected Investigators">
      {status === "live" ? (
        <>
          <p>
            You are <strong>{myName}</strong>
          </p>
          <ul className="presence-list">
            {names.map((name) => (
              <li key={name}>{name === myName ? name + " (you)" : name}</li>
            ))}
          </ul>
        </>
      ) : (
        <p className="hint-text">Not connected to the server.</p>
      )}
    </Panel>
  );
}

export default PresencePanel;
