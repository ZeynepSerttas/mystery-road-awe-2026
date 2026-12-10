import type { CaseInfo } from "../../types";
import Badge from "../components/Badge";

type CaseSummaryCardProps = {
  caseInfo: CaseInfo;
};

function CaseSummaryCard(props: CaseSummaryCardProps) {
  return (
    <div className="case-summary-card">
      <h3>{props.caseInfo.title}</h3>
      <p>
        <Badge variant="flagged">{props.caseInfo.status.toUpperCase()}</Badge>
      </p>
      <p>{props.caseInfo.summary}</p>
    </div>
  );
}

export default CaseSummaryCard;
