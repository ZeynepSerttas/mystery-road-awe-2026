import EmptyState from "../components/EmptyState";
import FetchStatus from "../components/FetchStatus";
import { useLocations } from "../hooks/useCaseData";
import LocationCard from "./LocationCard";

function LocationsPage() {
  const { state, retry } = useLocations();

  if (state.status !== "ready") {
    return <FetchStatus what="locations" state={state} onRetry={retry} />;
  }

  const locations = state.data;

  if (locations.length === 0) {
    return <EmptyState text="There are no locations in this case yet." />;
  }

  return (
    <div className="locations-grid">
      {locations.map((location) => (
        <LocationCard key={location.id} location={location} />
      ))}
    </div>
  );
}

export default LocationsPage;
