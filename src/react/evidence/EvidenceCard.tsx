import type { Evidence } from "../../types";
import { formatDate } from "../../utils/format";
import Badge from "../components/Badge";
import { getRelevanceVariant, getStatusVariant } from "../components/evidenceBadges";
import BookmarkButton from "./BookmarkButton";

type EvidenceCardProps = {
  item: Evidence;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  onOpen: () => void;
};

function EvidenceCard(props: EvidenceCardProps) {
  const item = props.item;

  return (
    <div className="evidence-card" onClick={props.onOpen}>
      <BookmarkButton
        evidenceTitle={item.title}
        isBookmarked={props.isBookmarked}
        onToggle={props.onToggleBookmark}
      />
      <h3>{item.title}</h3>
      <div className="evidence-meta">
        {item.id} &middot; {item.type} &middot; {formatDate(item.timestamp)}
      </div>
      <div className="evidence-summary">{item.summary}</div>
      {item.tags.includes("critical") && <Badge variant="critical">Critical</Badge>}
      <Badge variant={getStatusVariant(item.status)}>{item.status}</Badge>
      <Badge variant={getRelevanceVariant(item.relevance)}>{item.relevance}</Badge>
      <div>
        {item.tags.map((tag) => (
          <span key={tag} className="tag-chip">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default EvidenceCard;
