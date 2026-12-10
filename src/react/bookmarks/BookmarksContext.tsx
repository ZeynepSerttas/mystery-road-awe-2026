import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { ClientMessage, ServerMessage } from "../../../shared/protocol";

// "local" = there is no server (GitHub Pages)
export type ConnectionStatus = "connecting" | "live" | "disconnected" | "local";

// All that the rest of the app knows about bookmarks and the connection
type Bookmarks = {
  bookmarkIds: readonly string[];
  toggleBookmark: (id: string) => void;
  status: ConnectionStatus;
  // My own display name and the names of everybody who is connected
  myName: string;
  names: string[];
};

export const BookmarksContext = createContext<Bookmarks | null>(null);

// The same address as the page itself. Vite passes /ws on to the backend.
const SOCKET_URL = "ws://" + location.host + "/ws";

type BookmarksProviderProps = {
  children: ReactNode;
};

// Owns the bookmark state and the WebSocket connection. Everything inside it
// can call useBookmarks().
export function BookmarksProvider(props: BookmarksProviderProps) {
  // Always the last set the server sent us, never changed by a click directly
  const [bookmarkIds, setBookmarkIds] = useState<readonly string[]>([]);
  const [status, setStatus] = useState<ConnectionStatus>("connecting");
  const [myName, setMyName] = useState("");
  const [names, setNames] = useState<string[]>([]);
  // The open connection, so that toggleBookmark can use it too. A ref and not
  // state, because it is never shown on screen.
  const socketRef = useRef<WebSocket | null>(null);

  // An effect, because the connection is something outside of React
  useEffect(() => {
    let cleanedUp = false;
    const socket = new WebSocket(SOCKET_URL);
    socketRef.current = socket;

    socket.onopen = () => {
      console.log("open");
      setStatus("live");
      send(socket, { type: "request-state" });
    };

    socket.onmessage = (event) => {
      console.log("message", event.data);
      handleMessage(JSON.parse(event.data));
    };

    // Says nothing about the reason. onclose always comes right after it.
    socket.onerror = () => {
      console.log("error");
    };

    socket.onclose = (event) => {
      console.log("close", event.code);
      // We closed it ourselves, so nothing is wrong
      if (cleanedUp) return;
      setStatus("disconnected");
    };

    return () => {
      cleanedUp = true;
      socket.close();
    };
  }, []);

  // Every message type has its own case. Inside a case, TypeScript knows
  // exactly which fields the message has.
  function handleMessage(message: ServerMessage) {
    switch (message.type) {
      case "welcome":
        setMyName(message.name);
        break;
      case "presence-updated":
        setNames(message.names);
        break;
      case "workspace-state":
      case "bookmarks-updated":
        // Both bring the complete list, it simply replaces the old one
        setBookmarkIds(message.bookmarks);
        break;
      default:
        // Does not compile if a message type from the protocol has no case
        assertNever(message);
    }
  }

  // Only tells the server. The star changes when the new list comes back.
  function toggleBookmark(id: string) {
    const socket = socketRef.current;
    if (!socket || status !== "live") return;
    send(socket, { type: "toggle-bookmark", evidenceId: id });
  }

  return (
    <BookmarksContext value={{ bookmarkIds, toggleBookmark, status, myName, names }}>
      {props.children}
    </BookmarksContext>
  );
}

function send(socket: WebSocket, message: ClientMessage) {
  socket.send(JSON.stringify(message));
}

function assertNever(message: never) {
  console.warn("Unknown message from the server", message);
}

export function useBookmarks(): Bookmarks {
  const bookmarks = useContext(BookmarksContext);
  if (!bookmarks) {
    throw new Error("useBookmarks can only be used inside <BookmarksProvider>");
  }
  return bookmarks;
}
