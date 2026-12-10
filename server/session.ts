import { WebSocket } from "ws";
import type { ServerMessage } from "../shared/protocol.ts";

// The shared Workspace: knows all connected tabs, their names and the shared
// bookmarks. Everything is only in memory, so a restart of the server empties it.
export class WorkspaceSession {
  // One entry per open tab: its connection and its display name
  private clients = new Map<WebSocket, string>();

  // The ids of the bookmarked evidence. A Set, so no id can be in it twice.
  private bookmarks = new Set<string>();

  join(socket: WebSocket) {
    const name = this.createName();
    this.clients.set(socket, name);
    this.send(socket, { type: "welcome", name });
    this.sendState(socket);
    this.broadcastNames();
  }

  leave(socket: WebSocket) {
    this.clients.delete(socket);
    this.broadcastNames();
  }

  // The current bookmarks for one tab
  sendState(socket: WebSocket) {
    this.send(socket, { type: "workspace-state", bookmarks: [...this.bookmarks] });
  }

  toggleBookmark(evidenceId: string) {
    if (this.bookmarks.has(evidenceId)) {
      this.bookmarks.delete(evidenceId);
    } else {
      this.bookmarks.add(evidenceId);
    }
    // Everybody gets the complete list, also the tab that clicked
    this.broadcast({ type: "bookmarks-updated", bookmarks: [...this.bookmarks] });
  }

  private broadcastNames() {
    this.broadcast({ type: "presence-updated", names: [...this.clients.values()] });
  }

  // To one tab
  private send(socket: WebSocket, message: ServerMessage) {
    // A connection that is just closing cannot receive anything
    if (socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify(message));
    }
  }

  // To all tabs. The only loop over the connections in the whole server.
  private broadcast(message: ServerMessage) {
    for (const socket of this.clients.keys()) {
      this.send(socket, message);
    }
  }

  // A random name that nobody else has right now, e.g. "Investigator-42"
  private createName() {
    const usedNames = [...this.clients.values()];
    let name;
    do {
      name = "Investigator-" + Math.floor(Math.random() * 1000);
    } while (usedNames.includes(name));
    return name;
  }
}
