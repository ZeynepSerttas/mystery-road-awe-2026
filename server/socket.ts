// The WebSocket server. It runs next to Express on the same port, path /ws.

import type { Server } from "node:http";
import { WebSocketServer } from "ws";
import type { ClientMessage } from "../shared/protocol.ts";
import { WorkspaceSession } from "./session.ts";

export function startWebSocketServer(server: Server) {
  const webSocketServer = new WebSocketServer({ server, path: "/ws" });
  // One session that everybody shares
  const session = new WorkspaceSession();

  // Runs once for every tab that connects. socket is the connection to that tab.
  webSocketServer.on("connection", (socket) => {
    console.log("open");
    session.join(socket);

    socket.on("message", (data) => {
      console.log("message", data.toString());
      const message: ClientMessage = JSON.parse(data.toString());
      switch (message.type) {
        case "request-state":
          session.sendState(socket);
          break;
        case "toggle-bookmark":
          session.toggleBookmark(message.evidenceId);
          session.sendState(socket);
          break;
      }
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
