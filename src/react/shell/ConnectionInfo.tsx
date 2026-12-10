import { useBookmarks } from "../bookmarks/BookmarksContext";
import type { ConnectionStatus } from "../bookmarks/BookmarksContext";

const statusTexts: Record<ConnectionStatus, string> = {
  connecting: "Connecting…",
  live: "Live",
  reconnecting: "Reconnecting…",
  disconnected: "Disconnected",
  local: "",
};

// Shows in the header whether we are connected to the server
function ConnectionInfo() {
  const { status, reconnect } = useBookmarks();

  // GitHub Pages has no server, so there is nothing to show
  if (status === "local") return null;

  return (
    <p className="connection-info" role="status">
      <span className={"connection-dot connection-" + status} />
      {statusTexts[status]}
      {status === "disconnected" && (
        <button type="button" className="btn btn-secondary" onClick={reconnect}>
          Connect again
        </button>
      )}
    </p>
  );
}

export default ConnectionInfo;
