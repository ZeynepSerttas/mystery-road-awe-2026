import { Link } from "react-router";
import type { Evidence } from "../../types";

type BookmarkListProps = {
  items: Evidence[];
};

function BookmarkList(props: BookmarkListProps) {
  return (
    <div className="bookmarks-list">
      {props.items.length === 0 && (
        <p>No bookmarked evidence yet. Bookmark items from the Evidence view.</p>
      )}
      {props.items.map((item) => (
        <div key={item.id} className="mini-list-item">
          <strong>{item.id}</strong> &mdash; {item.title}{" "}
          <Link to={"/evidence/" + item.id} className="btn btn-small btn-secondary">
            Open
          </Link>
        </div>
      ))}
    </div>
  );
}

export default BookmarkList;
