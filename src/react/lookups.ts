// Small helpers to find things in the case data that belong together

import type { Evidence, Location, Person } from "../types";

// evidence.json is not consistent: most items use the person id ("nova-byte"),
// but some use the display name ("Nova Byte"). So check both.
export function evidenceMentionsPerson(item: Evidence, person: Person): boolean {
  return item.personIds.includes(person.id) || item.personIds.includes(person.name);
}

export function getEvidenceForPerson(evidence: Evidence[], person: Person): Evidence[] {
  return evidence.filter((item) => evidenceMentionsPerson(item, person));
}

// Turns location ids into readable text, e.g. "L01 - Robotics Lab".
// If an id is unknown, just show the id.
export function getLocationNames(locationIds: string[], locations: Location[]): string[] {
  const names: string[] = [];
  for (const id of locationIds) {
    const location = locations.find((loc) => loc.id === id);
    if (location) {
      names.push(location.id + " - " + location.name);
    } else {
      names.push(id);
    }
  }
  return names;
}
