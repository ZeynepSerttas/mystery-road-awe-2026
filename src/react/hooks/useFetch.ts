import { useEffect, useState } from "react";
import { HttpError } from "../api/client";

// Always exactly one of the three. "data" only exists when it is ready.
export type FetchState<T> =
  { status: "loading" } | { status: "error"; message: string } | { status: "ready"; data: T };

function getErrorMessage(error: unknown): string {
  // No answer at all is a TypeError. In development the request goes through
  // Vite, which answers with 502 when the backend is not running.
  if (error instanceof TypeError || (error instanceof HttpError && error.status === 502)) {
    return "The server could not be reached.";
  }
  return error instanceof Error ? error.message : String(error);
}

// Loads something and keeps track of loading, error and ready.
// "load" must be the same function on every render (defined outside of the
// component), otherwise the effect would run again and again.
export function useFetch<T>(load: (signal: AbortSignal) => Promise<T>) {
  const [state, setState] = useState<FetchState<T>>({ status: "loading" });
  // Counts up when the user clicks "Try again"
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: "loading" });

    load(controller.signal)
      .then((data) => {
        // The answer may have been there just before the request was cancelled
        if (!controller.signal.aborted) {
          setState({ status: "ready", data: data });
        }
      })
      .catch((error) => {
        // A cancelled request is not a real error
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }
        setState({ status: "error", message: getErrorMessage(error) });
      });

    // Runs when the component disappears or before the effect runs again
    return () => controller.abort();
  }, [load, attempt]);

  function retry() {
    setAttempt(attempt + 1);
  }

  return { state, retry };
}
