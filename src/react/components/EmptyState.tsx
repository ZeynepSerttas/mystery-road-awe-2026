type EmptyStateProps = {
  text: string;
};

// Shown when loading worked, but there is nothing to show
function EmptyState(props: EmptyStateProps) {
  return <div className="empty-state">{props.text}</div>;
}

export default EmptyState;
