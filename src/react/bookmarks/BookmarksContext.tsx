import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import { loadBookmarks, saveBookmarks } from "../storage";
import { addBookmark, removeBookmark } from "./bookmarks";

// All that the rest of the app knows about bookmarks. Where they come from
// (localStorage now, a server over WebSocket in Exercise 7) is only decided
// in this file, so only this file has to change then.
type Bookmarks = {
  bookmarkIds: readonly string[];
  toggleBookmark: (id: string) => void;
};

const BookmarksContext = createContext<Bookmarks | null>(null);

type BookmarksProviderProps = {
  children: ReactNode;
};

// Owns the bookmark state. Everything inside it can call useBookmarks().
export function BookmarksProvider(props: BookmarksProviderProps) {
  const [bookmarkIds, setBookmarkIds] = useState(() => loadBookmarks());

  function toggleBookmark(id: string) {
    // loadBookmarks() instead of bookmarkIds: another tab may have changed
    // the bookmarks in the meantime, and that must not get lost
    const savedIds = loadBookmarks();
    const newIds = bookmarkIds.includes(id)
      ? removeBookmark(savedIds, id)
      : addBookmark(savedIds, id);
    setBookmarkIds(newIds);
    saveBookmarks(newIds);
  }

  return (
    <BookmarksContext value={{ bookmarkIds, toggleBookmark }}>{props.children}</BookmarksContext>
  );
}

export function useBookmarks(): Bookmarks {
  const bookmarks = useContext(BookmarksContext);
  if (!bookmarks) {
    throw new Error("useBookmarks can only be used inside <BookmarksProvider>");
  }
  return bookmarks;
}
