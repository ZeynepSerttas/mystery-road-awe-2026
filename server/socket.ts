// The WebSocket server. It runs next to Express on the same port, path /ws.

import type { Server } from "node:http";
import { WebSocketServer } from "ws";
import { WorkspaceSession } from "./session.ts";

export function startWebSocketServer(server: Server) {
  const webSocketServer = new WebSocketServer({ server, path: "/ws" });
  // One session that everybody shares. Only in memory, gone after a restart.
  const session = new WorkspaceSession();

  // Runs once for every tab that connects. socket is the connection to that tab.
  webSocketServer.on("connection", (socket) => {
    console.log("open");
    session.join(socket);

    socket.on("message", (data) => {
      console.log("message", data.toString());
      // For now every message gets the same answer, there is no shared state yet
      socket.send(JSON.stringify({ type: "workspace-state", bookmarks: [] }));
    });

    socket.on("close", (code) => {
      console.log("close", code);
      session.leave(socket);
    });

    // Without this, one broken connection would stop the whole server
    socket.on("error", (error) => {
      console.log("error", error.message);
    });
  });
}
