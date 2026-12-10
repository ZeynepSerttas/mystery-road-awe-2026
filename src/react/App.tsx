import { useState } from "react";
import { HashRouter, Navigate, Route, Routes } from "react-router";
import { addBookmark, removeBookmark } from "./bookmarks/bookmarks";
import DashboardPage from "./dashboard/DashboardPage";
import EvidencePage from "./evidence/EvidencePage";
import KeyDemoPage from "./key-demo/KeyDemoPage";
import type { CaseData } from "./loadCaseData";
import LocationsPage from "./people-locations/LocationsPage";
import PeoplePage from "./people-locations/PeoplePage";
import PersonDetailPage from "./people-locations/PersonDetailPage";
import TeamLayout from "./people-locations/TeamLayout";
import AppHeader from "./shell/AppHeader";
import NotFoundPage from "./shell/NotFoundPage";
import { saveBookmarks } from "./storage";
import TimelinePage from "./timeline/TimelinePage";
import WorkspacePage from "./workspace/WorkspacePage";

type AppProps = {
  data: CaseData;
};

// HashRouter keeps the route behind a #, e.g. /react/#/team/people.
// GitHub Pages only serves real files, so a normal path like
// /react/team/people would be a 404 there when the page is reloaded.
function App(props: AppProps) {
  // Lives here because the dashboard, evidence and workspace pages all need it
  // and App is the closest component above all three
  const [bookmarkIds, setBookmarkIds] = useState<readonly string[]>(props.data.bookmarks);

  function handleToggleBookmark(id: string) {
    const newIds = bookmarkIds.includes(id)
      ? removeBookmark(bookmarkIds, id)
      : addBookmark(bookmarkIds, id);
    setBookmarkIds(newIds);
    saveBookmarks(newIds);
  }

  return (
    <HashRouter>
      <AppHeader />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route
            path="/dashboard"
            element={<DashboardPage data={props.data} bookmarkCount={bookmarkIds.length} />}
          />
          <Route
            path="/evidence/:evidenceId?"
            element={
              <EvidencePage
                data={props.data}
                bookmarkIds={bookmarkIds}
                onToggleBookmark={handleToggleBookmark}
              />
            }
          />

          {/* TeamLayout shows the heading and tabs, the child route goes into its <Outlet /> */}
          <Route path="/team" element={<TeamLayout />}>
            <Route index element={<Navigate to="/team/people" replace />} />
            <Route path="people" element={<PeoplePage data={props.data} />} />
            <Route path="people/:personId" element={<PersonDetailPage data={props.data} />} />
            <Route path="locations" element={<LocationsPage locations={props.data.locations} />} />
          </Route>

          <Route path="/timeline" element={<TimelinePage data={props.data} />} />
          <Route
            path="/workspace"
            element={<WorkspacePage data={props.data} bookmarkIds={bookmarkIds} />}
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
