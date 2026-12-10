import { useEffect } from "react";
import { useLocation } from "react-router";

// First part of the path -> what the browser tab says
const titles: Record<string, string> = {
  dashboard: "Dashboard",
  evidence: "Evidence",
  team: "People & Locations",
  timeline: "Timeline",
  workspace: "Workspace",
};

// Keeps the title of the browser tab in sync with the current view.
// The tab is outside of React, so this is an effect.
export function useDocumentTitle() {
  const { pathname } = useLocation();
  // "/team/people" -> "team"
  const view = titles[pathname.split("/")[1]] || "Case";

  useEffect(() => {
    document.title = view + " – Project ReMotion";
  }, [view]);
}
