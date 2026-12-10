// One hook per page. Each one loads exactly what the page needs, all requests
// at the same time. If one of them fails, the page shows the error.

import { getCase, getEvidence, getLocations, getPeople, getTimeline } from "../loadCaseData";
import { useFetch } from "./useFetch";

async function loadDashboard(signal: AbortSignal) {
  const [caseInfo, evidence, people, locations, timeline] = await Promise.all([
    getCase(signal),
    getEvidence(signal),
    getPeople(signal),
    getLocations(signal),
    getTimeline(signal),
  ]);
  return { caseInfo, evidence, people, locations, timeline };
}

async function loadEvidencePage(signal: AbortSignal) {
  const [evidence, people, locations] = await Promise.all([
    getEvidence(signal),
    getPeople(signal),
    getLocations(signal),
  ]);
  return { evidence, people, locations };
}

async function loadPeopleAndEvidence(signal: AbortSignal) {
  const [people, evidence] = await Promise.all([getPeople(signal), getEvidence(signal)]);
  return { people, evidence };
}

async function loadTimelinePage(signal: AbortSignal) {
  const [timeline, people, locations] = await Promise.all([
    getTimeline(signal),
    getPeople(signal),
    getLocations(signal),
  ]);
  return { timeline, people, locations };
}

export function useDashboardData() {
  return useFetch(loadDashboard);
}

export function useEvidenceData() {
  return useFetch(loadEvidencePage);
}

// For the people page, the person profile and the workspace
export function usePeopleAndEvidence() {
  return useFetch(loadPeopleAndEvidence);
}

export function useLocations() {
  return useFetch(getLocations);
}

export function useTimelineData() {
  return useFetch(loadTimelinePage);
}
