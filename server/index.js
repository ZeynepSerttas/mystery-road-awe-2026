// Starts the backend: npm run server
// Only for local development, it is not deployed.

import { createServer } from "node:http";
import { app } from "./app.js";
import { startWebSocketServer } from "./socket.ts";

const PORT = 3001;

// Not app.listen(), because the WebSocket server needs the HTTP server too.
// This way both run on the same port.
const server = createServer(app);
startWebSocketServer(server);

server.listen(PORT, () => {
  console.log("Backend running on http://localhost:" + PORT);
});
