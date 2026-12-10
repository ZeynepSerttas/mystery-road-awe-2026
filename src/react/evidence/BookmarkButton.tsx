import type { MouseEvent } from "react";
import { useBookmarks } from "../bookmarks/BookmarksContext";

type BookmarkButtonProps = {
  evidenceId: string;
  evidenceTitle: string;
};

function BookmarkButton(props: BookmarkButtonProps) {
  const { bookmarkIds, toggleBookmark } = useBookmarks();
  const isBookmarked = bookmarkIds.includes(props.evidenceId);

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
      onClick={handleClick}
    >
      {isBookmarked ? "★" : "☆"}
    </button>
  );
}

export default BookmarkButton;
