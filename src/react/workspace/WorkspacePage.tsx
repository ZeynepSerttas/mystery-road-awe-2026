import { useBookmarks } from "../bookmarks/BookmarksContext";
import type { CaseData } from "../loadCaseData";
import type { Notes } from "../storage";
import BookmarkList from "./BookmarkList";
import HypothesisForm from "./HypothesisForm";
import NotesList from "./NotesList";

type WorkspacePageProps = {
  data: CaseData;
  notes: Notes;
};

function WorkspacePage(props: WorkspacePageProps) {
  const { bookmarkIds } = useBookmarks();
  const bookmarkedItems = props.data.evidence.filter((item) => bookmarkIds.includes(item.id));

  return (
    <section className="view active">
      <h2>Investigator Workspace</h2>

      <div className="workspace-grid">
        <div className="workspace-col">
          <h3>Bookmarked Evidence</h3>
          <BookmarkList items={bookmarkedItems} />
        </div>
        <div className="workspace-col">
          <h3>Personal Notes</h3>
          <p className="hint-text">Notes are written in the details of an evidence item.</p>
          <NotesList evidence={props.data.evidence} notes={props.notes} />
        </div>
      </div>

      <HypothesisForm people={props.data.people} evidence={props.data.evidence} />
    </section>
  );
}

export default WorkspacePage;
