import { useBookmarks } from "../bookmarks/BookmarksContext";
import type { ConnectionStatus } from "../bookmarks/BookmarksContext";

const statusTexts: Record<ConnectionStatus, string> = {
  connecting: "Connecting…",
  live: "Live",
  disconnected: "Disconnected",
  local: "",
};

// Shows in the header whether we are connected to the server
function ConnectionInfo() {
  const { status } = useBookmarks();

  // GitHub Pages has no server, so there is nothing to show
  if (status === "local") return null;

  return (
    <p className="connection-info" role="status">
      <span className={"connection-dot connection-" + status} />
      {statusTexts[status]}
    </p>
  );
}

export default ConnectionInfo;
