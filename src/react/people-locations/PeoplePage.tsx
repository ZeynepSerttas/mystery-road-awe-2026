import { Link } from "react-router";
import type { CaseData } from "../loadCaseData";
import PersonCard from "./PersonCard";
import { getEvidenceForPerson } from "./personEvidence";

type PeoplePageProps = {
  data: CaseData;
};

function PeoplePage(props: PeoplePageProps) {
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
