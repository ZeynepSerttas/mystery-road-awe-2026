// Starts the backend: npm run server
// Only for local development, it is not deployed.

import { createServer } from "node:http";
import { app } from "./app.js";

const PORT = 3001;

// Not app.listen(), because the WebSocket server in Exercise 7 needs the HTTP
// server too. Then both run on the same port:
//   new WebSocketServer({ server, path: "/ws" })
const server = createServer(app);

server.listen(PORT, () => {
  console.log("Backend running on http://localhost:" + PORT);
});
