import { useState } from "react";
import { HashRouter, Navigate, Route, Routes } from "react-router";
import { addBookmark, removeBookmark } from "./bookmarks/bookmarks";
import DashboardPage from "./dashboard/DashboardPage";
import EvidencePage from "./evidence/EvidencePage";
import { updateEvidence } from "./evidence/updateEvidence";
import type { EvidenceChanges } from "./evidence/updateEvidence";
import KeyDemoPage from "./key-demo/KeyDemoPage";
import type { CaseData } from "./loadCaseData";
import LocationsPage from "./people-locations/LocationsPage";
import PeoplePage from "./people-locations/PeoplePage";
import PersonDetailPage from "./people-locations/PersonDetailPage";
import TeamLayout from "./people-locations/TeamLayout";
import AppHeader from "./shell/AppHeader";
import NotFoundPage from "./shell/NotFoundPage";
import { loadNotes, saveBookmarks, saveNotes } from "./storage";
import TimelinePage from "./timeline/TimelinePage";
import WorkspacePage from "./workspace/WorkspacePage";

type AppProps = {
  // What was in the JSON files at the start
  initialData: CaseData;
};

// HashRouter keeps the route behind a #, e.g. /react/#/team/people.
// GitHub Pages only serves real files, so a normal path like
// /react/team/people would be a 404 there when the page is reloaded.
function App(props: AppProps) {
  // These live here because several pages need them (dashboard, evidence,
  // workspace) and App is the closest component above them
  const [bookmarkIds, setBookmarkIds] = useState<readonly string[]>(props.initialData.bookmarks);
  const [evidence, setEvidence] = useState(props.initialData.evidence);
  const [notes, setNotes] = useState(() => loadNotes());

  // The case data with the current evidence (review status and relevance can change)
  const data: CaseData = { ...props.initialData, evidence: evidence };

  function handleToggleBookmark(id: string) {
    const newIds = bookmarkIds.includes(id)
      ? removeBookmark(bookmarkIds, id)
      : addBookmark(bookmarkIds, id);
    setBookmarkIds(newIds);
    saveBookmarks(newIds);
  }

  // Not saved anywhere, a reload brings back the original values (like vanilla)
  function handleChangeEvidence(id: string, changes: EvidenceChanges) {
    setEvidence(updateEvidence(evidence, id, changes));
  }

  function handleSaveNote(id: string, text: string) {
    const newNotes = { ...notes, [id]: text };
    setNotes(newNotes);
    saveNotes(newNotes);
  }

  return (
    <HashRouter>
      <AppHeader />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route
            path="/dashboard"
            element={<DashboardPage data={data} bookmarkCount={bookmarkIds.length} />}
          />
          <Route
            path="/evidence/:evidenceId?"
            element={
              <EvidencePage
                data={data}
                bookmarkIds={bookmarkIds}
                notes={notes}
                onToggleBookmark={handleToggleBookmark}
                onChangeEvidence={handleChangeEvidence}
                onSaveNote={handleSaveNote}
              />
            }
          />

          {/* TeamLayout shows the heading and tabs, the child route goes into its <Outlet /> */}
          <Route path="/team" element={<TeamLayout />}>
            <Route index element={<Navigate to="/team/people" replace />} />
            <Route path="people" element={<PeoplePage data={data} />} />
            <Route path="people/:personId" element={<PersonDetailPage data={data} />} />
            <Route path="locations" element={<LocationsPage locations={data.locations} />} />
          </Route>

          <Route path="/timeline" element={<TimelinePage data={data} />} />
          <Route
            path="/workspace"
            element={<WorkspacePage data={data} bookmarkIds={bookmarkIds} notes={notes} />}
          />

          {/* Throwaway page for Exercise 4 Demo 4, only reachable by typing #/key-demo */}
          <Route path="/key-demo" element={<KeyDemoPage />} />

          {/* Everything that matches no route above */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <footer className="app-footer">
        <p>
          Project ReMotion Investigation Portal &mdash; Research Center AI, Software and IT-Security
          of HCW (fictional case study)
        </p>
        <p>React version, migration in progress.</p>
      </footer>
    </HashRouter>
  );
}

export default App;
