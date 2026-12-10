import type { MouseEvent } from "react";
import { useBookmarks } from "../bookmarks/BookmarksContext";

type BookmarkButtonProps = {
  evidenceId: string;
  evidenceTitle: string;
};

function BookmarkButton(props: BookmarkButtonProps) {
  const { bookmarkIds, toggleBookmark, status } = useBookmarks();
  const isBookmarked = bookmarkIds.includes(props.evidenceId);
  // Without the server a click would be lost, so better not allow it
  const isOffline = status !== "live" && status !== "local";

  function handleClick(event: MouseEvent) {
    // The button is inside a clickable card. Without this, the click would
    // go on to the card and also open the details.
    event.stopPropagation();
    toggleBookmark(props.evidenceId);
  }

  return (
    <button
      type="button"
      className={isBookmarked ? "bookmark-btn active" : "bookmark-btn"}
      aria-label={"Toggle bookmark for " + props.evidenceTitle}
      disabled={isOffline}
      title={isOffline ? "Not connected, bookmarks cannot be changed right now" : undefined}
      onClick={handleClick}
    >
      {isBookmarked ? "★" : "☆"}
    </button>
  );
}

export default BookmarkButton;
