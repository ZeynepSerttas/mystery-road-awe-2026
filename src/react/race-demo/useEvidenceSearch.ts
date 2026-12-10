import { useEffect, useState } from "react";
import type { Evidence } from "../../types";
import { searchEvidence } from "../loadCaseData";

type SearchResult = {
  // Which search text this result belongs to
  query: string;
  items: Evidence[];
};

// Searches on the server every time the query changes.
// abortOld = false shows the race: an old, slow answer can overwrite a new one.
export function useEvidenceSearch(query: string, abortOld: boolean): SearchResult | null {
  const [result, setResult] = useState<SearchResult | null>(null);

  useEffect(() => {
    if (query === "") {
      return;
    }

    const controller = new AbortController();
    // One letter is slow, more letters are fast, so the older request is
    // answered later
    const delay = query.length === 1 ? 3000 : 1000;

    console.log("request:", query);
    searchEvidence(query, delay, controller.signal)
      .then((items) => {
        console.log("answer:", query);
        setResult({ query, items });
      })
      .catch((error) => {
        // A cancelled request is not a real error
        if (error instanceof Error && error.name === "AbortError") {
          console.log("cancelled:", query);
          return;
        }
        console.error(error);
      });

    // Runs before the effect for the next query starts
    return () => {
      if (abortOld) {
        controller.abort();
      }
    };
  }, [query, abortOld]);

  return result;
}
