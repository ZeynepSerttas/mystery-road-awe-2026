// Checks a message before the server does anything with it. The TypeScript types
// cannot do that: they are gone when the code runs, and a message can come from
// any program, not only from our app.

import type { ClientMessage } from "../shared/protocol.ts";
import { isKnownEvidenceId } from "./caseData.js";

// Returns the message if it is valid, otherwise null
export function readMessage(text: string): ClientMessage | null {
  // unknown = we know nothing about it yet, so TypeScript forces us to check
  let message: unknown;
  try {
    message = JSON.parse(text);
  } catch {
    console.log("rejected: not valid JSON");
    return null;
  }

  // "null", "5" or "[]" are valid JSON too, but not a message
  if (typeof message !== "object" || message === null || !("type" in message)) {
    console.log("rejected: no type");
    return null;
  }

  if (message.type === "request-state") {
    return { type: "request-state" };
  }

  if (message.type === "toggle-bookmark") {
    const evidenceId = "evidenceId" in message ? message.evidenceId : undefined;
    if (typeof evidenceId !== "string" || !isKnownEvidenceId(evidenceId)) {
      console.log("rejected: unknown evidence id");
      return null;
    }
    return { type: "toggle-bookmark", evidenceId };
  }

  console.log("rejected: unknown message type");
  return null;
}
