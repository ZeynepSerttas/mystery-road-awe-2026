import type { MouseEvent } from "react";

type BookmarkButtonProps = {
  evidenceTitle: string;
  isBookmarked: boolean;
  onToggle: () => void;
};

function BookmarkButton(props: BookmarkButtonProps) {
  function handleClick(event: MouseEvent) {
    // The button is inside a clickable card. Without this, the click would
    // go on to the card and also open the details.
    event.stopPropagation();
    props.onToggle();
  }

  return (
    <button
      type="button"
      className={props.isBookmarked ? "bookmark-btn active" : "bookmark-btn"}
      aria-label={"Toggle bookmark for " + props.evidenceTitle}
      onClick={handleClick}
    >
      {props.isBookmarked ? "★" : "☆"}
    </button>
  );
}

export default BookmarkButton;
