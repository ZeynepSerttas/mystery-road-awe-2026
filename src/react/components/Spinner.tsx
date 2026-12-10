type SpinnerProps = {
  label: string;
};

// Shown while data is loading
function Spinner(props: SpinnerProps) {
  return (
    <div className="evidence-loading">
      <div className="spinner"></div>
      <p>{props.label}</p>
    </div>
  );
}

export default Spinner;
