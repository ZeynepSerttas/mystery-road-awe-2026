import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { ClientMessage, ServerMessage } from "../../../shared/protocol";
import { loadBookmarks, saveBookmarks } from "../storage";
import { addBookmark, removeBookmark } from "./bookmarks";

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
  const [bookmarkIds, setBookmarkIds] = useState(() => loadBookmarks());
  const [status, setStatus] = useState<ConnectionStatus>("connecting");
  const [myName, setMyName] = useState("");
  const [names, setNames] = useState<string[]>([]);

  // An effect, because the connection is something outside of React
  useEffect(() => {
    let cleanedUp = false;
    const socket = new WebSocket(SOCKET_URL);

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
        // The server has no shared bookmarks yet
        break;
      default:
        // Does not compile if a message type from the protocol has no case
        assertNever(message);
    }
  }

  function toggleBookmark(id: string) {
    // loadBookmarks() instead of bookmarkIds: another tab may have changed
    // the bookmarks in the meantime, and that must not get lost
    const savedIds = loadBookmarks();
    const newIds = bookmarkIds.includes(id)
      ? removeBookmark(savedIds, id)
      : addBookmark(savedIds, id);
    setBookmarkIds(newIds);
    saveBookmarks(newIds);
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
