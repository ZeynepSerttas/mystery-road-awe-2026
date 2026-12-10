import { Link, useParams } from "react-router";
import FetchStatus from "../components/FetchStatus";
import Panel from "../components/Panel";
import { usePeopleAndEvidence } from "../hooks/useCaseData";
import PersonCard from "./PersonCard";
import { getEvidenceForPerson } from "../lookups";

// One person, chosen by the URL: /team/people/nova-byte -> personId "nova-byte"
function PersonDetailPage() {
  const { state, retry } = usePeopleAndEvidence();
  // personId is "string | undefined" for TypeScript. The URL can contain
  // anything, so there may be no person with this id.
  const { personId } = useParams();

  if (state.status !== "ready") {
    return <FetchStatus what="person" state={state} onRetry={retry} />;
  }

  const person = state.data.people.find((p) => p.id === personId);

  if (!person) {
    return (
      <>
        <p>There is no person with the id &ldquo;{personId}&rdquo;.</p>
        <p>
          <Link to="/team/people">Back to all people</Link>
        </p>
      </>
    );
  }

  const evidence = getEvidenceForPerson(state.data.evidence, person);

  return (
    <>
      <p>
        <Link to="/team/people">Back to all people</Link>
      </p>
      <div className="people-grid">
        <PersonCard person={person} evidenceCount={evidence.length}>
          <Link to={"/timeline?person=" + person.id} className="btn btn-secondary btn-small">
            Show on timeline
          </Link>
        </PersonCard>
        <Panel title="Related evidence">
          {evidence.length === 0 && <p>No related evidence.</p>}
          {evidence.map((item) => (
            <div key={item.id} className="mini-list-item">
              <strong>{item.id}</strong> &mdash; {item.title}
            </div>
          ))}
        </Panel>
      </div>
    </>
  );
}

export default PersonDetailPage;
