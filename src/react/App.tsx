import { useState } from "react";
import { HashRouter, Navigate, Route, Routes } from "react-router";
import { BookmarksProvider } from "./bookmarks/BookmarksContext";
import LocalBookmarksProvider from "./bookmarks/LocalBookmarksProvider";
import DashboardPage from "./dashboard/DashboardPage";
import EffectDemoPage from "./effect-demo/EffectDemoPage";
import EvidencePage from "./evidence/EvidencePage";
import type { AllEvidenceChanges, EvidenceChanges } from "./evidence/updateEvidence";
import KeyDemoPage from "./key-demo/KeyDemoPage";
import LocationsPage from "./people-locations/LocationsPage";
import PeoplePage from "./people-locations/PeoplePage";
import PersonDetailPage from "./people-locations/PersonDetailPage";
import TeamLayout from "./people-locations/TeamLayout";
import AppHeader from "./shell/AppHeader";
import NotFoundPage from "./shell/NotFoundPage";
import { loadNotes, saveNotes } from "./storage";
import RaceDemoPage from "./race-demo/RaceDemoPage";
import TimelinePage from "./timeline/TimelinePage";
import WorkspacePage from "./workspace/WorkspacePage";

// GitHub Pages has no server, so the bookmarks stay in the browser there
const Bookmarks = import.meta.env.DEV ? BookmarksProvider : LocalBookmarksProvider;

// HashRouter keeps the route behind a #, e.g. /react/#/team/people.
// GitHub Pages only serves real files, so a normal path like
// /react/team/people would be a 404 there when the page is reloaded.
function App() {
  // These live here because several pages need them and App is the closest
  // component above them. The bookmarks are in BookmarksProvider.
  const [evidenceChanges, setEvidenceChanges] = useState<AllEvidenceChanges>({});
  const [notes, setNotes] = useState(() => loadNotes());

  // Not saved anywhere, a reload brings back the original values (like vanilla)
  function handleChangeEvidence(id: string, changes: EvidenceChanges) {
    setEvidenceChanges({ ...evidenceChanges, [id]: { ...evidenceChanges[id], ...changes } });
  }

  function handleSaveNote(id: string, text: string) {
    // loadNotes() instead of the notes in state: another tab may have saved
    // a note in the meantime, and it must not get lost
    const newNotes = { ...loadNotes(), [id]: text };
    setNotes(newNotes);
    saveNotes(newNotes);
  }

  return (
    <Bookmarks>
      <HashRouter>
        <AppHeader />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route
              path="/dashboard"
              element={<DashboardPage evidenceChanges={evidenceChanges} />}
            />
            <Route
              path="/evidence/:evidenceId?"
              element={
                <EvidencePage
                  evidenceChanges={evidenceChanges}
                  notes={notes}
                  onChangeEvidence={handleChangeEvidence}
                  onSaveNote={handleSaveNote}
                />
              }
            />

            {/* TeamLayout shows the heading and tabs, the child route goes into its <Outlet /> */}
            <Route path="/team" element={<TeamLayout />}>
              <Route index element={<Navigate to="/team/people" replace />} />
              <Route path="people" element={<PeoplePage />} />
              <Route path="people/:personId" element={<PersonDetailPage />} />
              <Route path="locations" element={<LocationsPage />} />
            </Route>

            <Route path="/timeline" element={<TimelinePage />} />
            <Route path="/workspace" element={<WorkspacePage notes={notes} />} />

            {/* Throwaway page for Exercise 4 Demo 4, only reachable by typing #/key-demo */}
            <Route path="/key-demo" element={<KeyDemoPage />} />

            {/* Throwaway page for Exercise 6 Demo 1-3, only reachable by typing #/effect-demo */}
            <Route path="/effect-demo" element={<EffectDemoPage />} />

            {/* Throwaway page for Exercise 6 Demo 7, only reachable by typing #/race-demo */}
            <Route path="/race-demo" element={<RaceDemoPage />} />

            {/* Everything that matches no route above */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <footer className="app-footer">
          <p>
            Project ReMotion Investigation Portal &mdash; Research Center AI, Software and
            IT-Security of HCW (fictional case study)
          </p>
          <p>React version. All five views run on React.</p>
        </footer>
      </HashRouter>
    </Bookmarks>
  );
}

export default App;
