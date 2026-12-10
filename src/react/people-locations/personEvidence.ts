import type { Evidence, Person } from "../../types";

// evidence.json is not consistent: most items use the person id ("nova-byte"),
// but some use the display name ("Nova Byte"). So check both.
export function getEvidenceForPerson(evidence: Evidence[], person: Person): Evidence[] {
  return evidence.filter(
    (item) => item.personIds.includes(person.id) || item.personIds.includes(person.name),
  );
}
