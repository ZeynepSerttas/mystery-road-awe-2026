import { WebSocket } from "ws";
import type { ServerMessage } from "../shared/protocol.ts";

// The shared Workspace: knows all connected tabs and their names.
export class WorkspaceSession {
  // One entry per open tab: its connection and its display name
  private clients = new Map<WebSocket, string>();

  join(socket: WebSocket) {
    const name = this.createName();
    this.clients.set(socket, name);
    this.send(socket, { type: "welcome", name });
    this.broadcastNames();
  }

  leave(socket: WebSocket) {
    this.clients.delete(socket);
    this.broadcastNames();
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
