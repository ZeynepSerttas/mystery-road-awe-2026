// Everything that reads or writes localStorage in the React app.
// Same keys as the vanilla app, so both show the same data.

const NOTES_KEY = "remotion_notes";
const BOOKMARKS_KEY = "remotion_bookmarks";

// One note per evidence id, e.g. { E04: "check the camera" }
export type Notes = Record<string, string>;

function readJson(key: string): unknown {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as unknown) : null;
  } catch {
    return null;
  }
}

// Returns false if the browser did not allow saving (e.g. storage is full)
function writeJson(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function loadNotes(): Notes {
  const stored = readJson(NOTES_KEY);
  if (stored && typeof stored === "object" && !Array.isArray(stored)) {
    return stored as Notes;
  }
  return {};
}

export function saveNotes(notes: Notes): boolean {
  return writeJson(NOTES_KEY, notes);
}

export function saveBookmarks(bookmarkIds: string[]): boolean {
  return writeJson(BOOKMARKS_KEY, bookmarkIds);
}
