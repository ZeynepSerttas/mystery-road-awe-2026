import ErrorBanner from "./ErrorBanner";
import Spinner from "./Spinner";

type FetchStatusProps = {
  // What is being loaded, e.g. "evidence"
  what: string;
  state: { status: "loading" } | { status: "error"; message: string };
  onRetry: () => void;
};

// What a page shows as long as its data is not ready
function FetchStatus(props: FetchStatusProps) {
  if (props.state.status === "loading") {
    return <Spinner label={"Loading " + props.what + "…"} />;
  }
  return <ErrorBanner message={props.state.message} onRetry={props.onRetry} />;
}

export default FetchStatus;
