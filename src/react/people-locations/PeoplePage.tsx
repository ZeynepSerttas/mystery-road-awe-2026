import { Link } from "react-router";
import EmptyState from "../components/EmptyState";
import type { CaseData } from "../loadCaseData";
import PersonCard from "./PersonCard";
import { getEvidenceForPerson } from "../lookups";

type PeoplePageProps = {
  data: CaseData;
};

function PeoplePage(props: PeoplePageProps) {
  if (props.data.people.length === 0) {
    return <EmptyState text="There are no people in this case yet." />;
  }

  return (
    <div className="people-grid">
      {props.data.people.map((person) => (
        <PersonCard
          key={person.id}
          person={person}
          evidenceCount={getEvidenceForPerson(props.data.evidence, person).length}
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
