import { Link } from "react-router";
import { useBookmarks } from "../bookmarks/BookmarksContext";
import FetchStatus from "../components/FetchStatus";
import { applyEvidenceChanges } from "../evidence/updateEvidence";
import type { AllEvidenceChanges } from "../evidence/updateEvidence";
import { useDashboardData } from "../hooks/useCaseData";
import CaseSummaryCard from "./CaseSummaryCard";
import StatCard from "./StatCard";
import ReviewProgress from "./ReviewProgress";
import RecentEvidenceList from "./RecentEvidenceList";
import RecentTimelineList from "./RecentTimelineList";

type DashboardPageProps = {
  evidenceChanges: AllEvidenceChanges;
};

function DashboardPage(props: DashboardPageProps) {
  const { bookmarkIds } = useBookmarks();
  const { state, retry } = useDashboardData();

  if (state.status !== "ready") {
    return (
      <section className="view active">
        <h2>Case Dashboard</h2>
        <FetchStatus what="case file" state={state} onRetry={retry} />
      </section>
    );
  }

  const { caseInfo, people, locations, timeline } = state.data;
  const evidence = applyEvidenceChanges(state.data.evidence, props.evidenceChanges);

  // Counted fresh on every render, not stored anywhere
  let reviewedCount = 0;
  for (const item of evidence) {
    if (item.status.toLowerCase() === "reviewed") {
      reviewedCount++;
    }
  }

  return (
    <section className="view active">
      <h2>Case Dashboard</h2>

      <div className="intro-card">
        <h3>How to use this portal</h3>
        <p>
          Everything gathered on the case so far is organised into four working views. Use the
          navigation bar at the top to move between them at any time.
        </p>
        <div className="howto-grid">
          <div className="howto-item">
            <h4>1. Evidence Catalogue</h4>
            <p>
              Search, filter, and sort every evidence item. Open one for full details, related
              people and locations, and to add a private note.
            </p>
            <Link to="/evidence" className="btn btn-secondary btn-small">
              Go to Evidence
            </Link>
          </div>
          <div className="howto-item">
            <h4>2. People & Locations</h4>
            <p>
              Read profiles and statements from the six team members involved, and look up the six
              key locations in the investigation.
            </p>
            <Link to="/team" className="btn btn-secondary btn-small">
              Go to People & Locations
            </Link>
          </div>
          <div className="howto-item">
            <h4>3. Timeline</h4>
            <p>
              Walk through events in chronological order, filter by person, location, or type, and
              jump straight to the evidence behind any event.
            </p>
            <Link to="/timeline" className="btn btn-secondary btn-small">
              Go to Timeline
            </Link>
          </div>
          <div className="howto-item">
            <h4>4. Investigator Workspace</h4>
            <p>
              Your bookmarked evidence and notes collect here. Draft a hypothesis — who you suspect,
              why, and how confident you are — it's saved automatically in your browser.
            </p>
            <Link to="/workspace" className="btn btn-secondary btn-small">
              Go to Workspace
            </Link>
          </div>
        </div>
      </div>

      <CaseSummaryCard caseInfo={caseInfo} />

      <div className="stat-grid">
        <StatCard value={evidence.length} label="Evidence items" />
        <StatCard value={people.length} label="People" />
        <StatCard value={locations.length} label="Locations" />
        <StatCard value={bookmarkIds.length} label="Bookmarked" />
        <StatCard value={reviewedCount} label="Reviewed" />
      </div>

      <ReviewProgress reviewedCount={reviewedCount} totalCount={evidence.length} />

      <div className="dashboard-columns">
        <RecentEvidenceList evidence={evidence} />
        <RecentTimelineList timeline={timeline} />
      </div>
    </section>
  );
}

export default DashboardPage;
