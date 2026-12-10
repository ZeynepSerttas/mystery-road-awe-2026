import type { Evidence, Person } from "../../types";
import type { CaseData } from "../loadCaseData";
import PersonCard from "./PersonCard";

type PeoplePageProps = {
  data: CaseData;
};

// evidence.json is not consistent: most items use the person id ("nova-byte"),
// but some use the display name ("Nova Byte"). So check both.
function countEvidenceForPerson(evidence: Evidence[], person: Person): number {
  let count = 0;
  for (const item of evidence) {
    if (item.personIds.includes(person.id) || item.personIds.includes(person.name)) {
      count++;
    }
  }
  return count;
}

function PeoplePage(props: PeoplePageProps) {
  return (
    <div className="people-grid">
      {props.data.people.map((person) => (
        <PersonCard
          key={person.id}
          person={person}
          evidenceCount={countEvidenceForPerson(props.data.evidence, person)}
        />
      ))}
    </div>
  );
}

export default PeoplePage;
