import { useBookmarks } from "../bookmarks/BookmarksContext";
import FetchStatus from "../components/FetchStatus";
import { usePeopleAndEvidence } from "../hooks/useCaseData";
import type { Notes } from "../storage";
import BookmarkList from "./BookmarkList";
import HypothesisForm from "./HypothesisForm";
import NotesList from "./NotesList";
import PresencePanel from "./PresencePanel";

type WorkspacePageProps = {
  notes: Notes;
};

function WorkspacePage(props: WorkspacePageProps) {
  const { bookmarkIds } = useBookmarks();
  const { state, retry } = usePeopleAndEvidence();

  if (state.status !== "ready") {
    return (
      <section className="view active">
        <h2>Investigator Workspace</h2>
        <FetchStatus what="workspace" state={state} onRetry={retry} />
      </section>
    );
  }

  const { people, evidence } = state.data;
  const bookmarkedItems = evidence.filter((item) => bookmarkIds.includes(item.id));

  return (
    <section className="view active">
      <h2>Investigator Workspace</h2>

      <PresencePanel />

      <div className="workspace-grid">
        <div className="workspace-col">
          <h3>Bookmarked Evidence</h3>
          <BookmarkList items={bookmarkedItems} />
        </div>
        <div className="workspace-col">
          <h3>Personal Notes</h3>
          <p className="hint-text">Notes are written in the details of an evidence item.</p>
          <NotesList evidence={evidence} notes={props.notes} />
        </div>
      </div>

      <HypothesisForm people={people} evidence={evidence} />
    </section>
  );
}

export default WorkspacePage;
