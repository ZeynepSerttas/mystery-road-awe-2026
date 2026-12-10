// All messages between browser and server. Both sides import this file, so
// they can never have a different idea of what a message looks like.

// Browser -> server
export type ClientMessage =
  { type: "toggle-bookmark"; evidenceId: string } | { type: "request-state" };

// Server -> browser
export type ServerMessage =
  | { type: "welcome"; name: string }
  | { type: "workspace-state"; bookmarks: string[] }
  | { type: "bookmarks-updated"; bookmarks: string[] }
  | { type: "presence-updated"; names: string[] };
