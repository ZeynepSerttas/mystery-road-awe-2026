import { useState } from "react";
import type { ReactNode } from "react";
import { loadBookmarks, saveBookmarks } from "../storage";
import { BookmarksContext } from "./BookmarksContext";
import { addBookmark, removeBookmark } from "./bookmarks";

type LocalBookmarksProviderProps = {
  children: ReactNode;
};

// Only for GitHub Pages: there is no server there, so the bookmarks are kept
// in localStorage like before Exercise 7 and are not shared.
function LocalBookmarksProvider(props: LocalBookmarksProviderProps) {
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
    <BookmarksContext
      value={{
        bookmarkIds,
        toggleBookmark,
        status: "local",
        reconnect: () => {},
        myName: "",
        names: [],
      }}
    >
      {props.children}
    </BookmarksContext>
  );
}

export default LocalBookmarksProvider;
