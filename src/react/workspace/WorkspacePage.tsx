import type { CaseData } from "../loadCaseData";
import type { Notes } from "../storage";
import BookmarkList from "./BookmarkList";
import HypothesisForm from "./HypothesisForm";
import NotesList from "./NotesList";

type WorkspacePageProps = {
  data: CaseData;
  bookmarkIds: readonly string[];
  notes: Notes;
};

function WorkspacePage(props: WorkspacePageProps) {
  const bookmarkedItems = props.data.evidence.filter((item) => props.bookmarkIds.includes(item.id));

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
