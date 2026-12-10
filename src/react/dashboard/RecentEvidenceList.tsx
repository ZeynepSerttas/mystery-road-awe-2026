import type { Evidence } from "../../types";
import Badge from "../components/Badge";
import type { BadgeVariant } from "../components/Badge";
import Panel from "../components/Panel";

type RecentEvidenceListProps = {
  evidence: Evidence[];
};

// The data mixes "Reviewed" and "reviewed", so compare in lower case
function getStatusVariant(status: string): BadgeVariant {
  const lowerStatus = status.toLowerCase();
  if (lowerStatus === "reviewed") return "reviewed";
  if (lowerStatus === "flagged") return "flagged";
  return "unreviewed";
}

function RecentEvidenceList(props: RecentEvidenceListProps) {
  // slice() makes a copy, so reverse() does not change the original array
  const recentEvidence = props.evidence.slice(-5).reverse();

  return (
    <Panel title="Recent evidence">
      {recentEvidence.length === 0 && <p>No evidence loaded yet.</p>}
      {recentEvidence.map((item) => (
        <div key={item.id} className="mini-list-item">
          <strong>{item.id}</strong> &mdash; {item.title}{" "}
          <Badge variant={getStatusVariant(item.status)}>{item.status}</Badge>
        </div>
      ))}
    </Panel>
  );
}

export default RecentEvidenceList;
