type ErrorBannerProps = {
  message: string;
  onRetry: () => void;
};

// Shown when loading data failed
function ErrorBanner(props: ErrorBannerProps) {
  return (
    <div className="error-banner">
      <h3>The data could not be loaded</h3>
      <p>{props.message}</p>
      <button type="button" className="btn btn-secondary" onClick={props.onRetry}>
        Try again
      </button>
    </div>
  );
}

export default ErrorBanner;
