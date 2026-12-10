import { useEffect, useState } from "react";
import { HashRouter, Navigate, Route, Routes } from "react-router";
import { BookmarksProvider } from "./bookmarks/BookmarksContext";
import DashboardPage from "./dashboard/DashboardPage";
import EffectDemoPage from "./effect-demo/EffectDemoPage";
import EvidencePage from "./evidence/EvidencePage";
import { applyEvidenceChanges } from "./evidence/updateEvidence";
import type { AllEvidenceChanges, EvidenceChanges } from "./evidence/updateEvidence";
import KeyDemoPage from "./key-demo/KeyDemoPage";
import { loadCaseData } from "./loadCaseData";
import type { CaseData } from "./loadCaseData";
import LocationsPage from "./people-locations/LocationsPage";
import PeoplePage from "./people-locations/PeoplePage";
import PersonDetailPage from "./people-locations/PersonDetailPage";
import TeamLayout from "./people-locations/TeamLayout";
import AppHeader from "./shell/AppHeader";
import LoadingOverlay from "./shell/LoadingOverlay";
import NotFoundPage from "./shell/NotFoundPage";
import { loadNotes, saveNotes } from "./storage";
import TimelinePage from "./timeline/TimelinePage";
import WorkspacePage from "./workspace/WorkspacePage";

// HashRouter keeps the route behind a #, e.g. /react/#/team/people.
// GitHub Pages only serves real files, so a normal path like
// /react/team/people would be a 404 there when the page is reloaded.
function App() {
  // null means: not loaded yet
  const [serverData, setServerData] = useState<CaseData | null>(null);

  // Loading is an effect, because the server is outside of React.
  // [] means: only once, when App appears on the page.
  useEffect(() => {
    loadCaseData().then((data) => setServerData(data));
  }, []);

  // These live here because several pages need them (dashboard, evidence,
  // workspace) and App is the closest component above them.
  // The bookmarks are in BookmarksProvider.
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

  if (!serverData) {
    return <LoadingOverlay message="Loading case file…" />;
  }

  // The data from the server with the changes of the user on top
  const data: CaseData = {
    ...serverData,
    evidence: applyEvidenceChanges(serverData.evidence, evidenceChanges),
  };

  return (
    <BookmarksProvider>
      <HashRouter>
        <AppHeader />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage data={data} />} />
            <Route
              path="/evidence/:evidenceId?"
              element={
                <EvidencePage
                  data={data}
                  notes={notes}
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
            <Route path="/workspace" element={<WorkspacePage data={data} notes={notes} />} />

            {/* Throwaway page for Exercise 4 Demo 4, only reachable by typing #/key-demo */}
            <Route path="/key-demo" element={<KeyDemoPage />} />

            {/* Throwaway page for Exercise 6 Demo 1-3, only reachable by typing #/effect-demo */}
            <Route path="/effect-demo" element={<EffectDemoPage />} />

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
    </BookmarksProvider>
  );
}

export default App;
