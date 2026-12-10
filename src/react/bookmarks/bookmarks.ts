// Changes to the bookmark list. Both functions return a NEW array and never
// change the one they get ("readonly" makes TypeScript check that).
//
// Doing the same change twice is harmless: adding E04 again changes nothing.
// That is on purpose. With a server (Exercise 7) the same message can arrive
// twice, and a plain "toggle" would then switch the bookmark off again.

export function addBookmark(ids: readonly string[], id: string): readonly string[] {
  return ids.includes(id) ? ids : [...ids, id];
}

export function removeBookmark(ids: readonly string[], id: string): readonly string[] {
  return ids.filter((bookmarkId) => bookmarkId !== id);
}
