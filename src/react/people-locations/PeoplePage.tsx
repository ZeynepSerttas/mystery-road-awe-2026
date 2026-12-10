import { Link } from "react-router";
import EmptyState from "../components/EmptyState";
import FetchStatus from "../components/FetchStatus";
import { usePeopleAndEvidence } from "../hooks/useCaseData";
import PersonCard from "./PersonCard";
import { getEvidenceForPerson } from "../lookups";

function PeoplePage() {
  const { state, retry } = usePeopleAndEvidence();

  if (state.status !== "ready") {
    return <FetchStatus what="people" state={state} onRetry={retry} />;
  }

  const { people, evidence } = state.data;

  if (people.length === 0) {
    return <EmptyState text="There are no people in this case yet." />;
  }

  return (
    <div className="people-grid">
      {people.map((person) => (
        <PersonCard
          key={person.id}
          person={person}
          evidenceCount={getEvidenceForPerson(evidence, person).length}
        >
          <Link to={"/team/people/" + person.id} className="btn btn-secondary btn-small">
            View profile
          </Link>
        </PersonCard>
      ))}
    </div>
  );
}

export default PeoplePage;
