import { useEffect, useState } from "react";
import { HashRouter, Navigate, Route, Routes } from "react-router";
import { BookmarksProvider } from "./bookmarks/BookmarksContext";
import ErrorBanner from "./components/ErrorBanner";
import Spinner from "./components/Spinner";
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
import NotFoundPage from "./shell/NotFoundPage";
import { loadNotes, saveNotes } from "./storage";
import RaceDemoPage from "./race-demo/RaceDemoPage";
import TimelinePage from "./timeline/TimelinePage";
import WorkspacePage from "./workspace/WorkspacePage";

// Always exactly one of the three. "data" only exists when it is ready.
type LoadState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; data: CaseData };

function getErrorMessage(error: unknown): string {
  // fetch throws a TypeError when there is no answer at all
  if (error instanceof TypeError) {
    return "The server could not be reached.";
  }
  return error instanceof Error ? error.message : String(error);
}

// HashRouter keeps the route behind a #, e.g. /react/#/team/people.
// GitHub Pages only serves real files, so a normal path like
// /react/team/people would be a 404 there when the page is reloaded.
function App() {
  const [state, setState] = useState<LoadState>({ status: "loading" });
  // Counts up when the user clicks "Try again"
  const [attempt, setAttempt] = useState(0);

  // Loading is an effect, because the server is outside of React.
  // [attempt] means: when App appears on the page, and on every "Try again".
  useEffect(() => {
    const controller = new AbortController();
    setState({ status: "loading" });

    loadCaseData(controller.signal)
      .then((data) => setState({ status: "ready", data: data }))
      .catch((error) => {
        // A cancelled request is not a real error
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }
        setState({ status: "error", message: getErrorMessage(error) });
      });

    // Cancels the old requests before the effect runs again
    return () => controller.abort();
  }, [attempt]);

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

  if (state.status !== "ready") {
    return (
      <HashRouter>
        <AppHeader />
        <main className="app-main">
          {state.status === "loading" ? (
            <Spinner label="Loading case file…" />
          ) : (
            <ErrorBanner message={state.message} onRetry={() => setAttempt(attempt + 1)} />
          )}
        </main>
      </HashRouter>
    );
  }

  // The data from the server with the changes of the user on top
  const data: CaseData = {
    ...state.data,
    evidence: applyEvidenceChanges(state.data.evidence, evidenceChanges),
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
    </BookmarksProvider>
  );
}

export default App;
