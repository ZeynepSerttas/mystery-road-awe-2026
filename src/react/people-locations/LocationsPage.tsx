import type { Location } from "../../types";
import EmptyState from "../components/EmptyState";
import LocationCard from "./LocationCard";

type LocationsPageProps = {
  locations: Location[];
};

function LocationsPage(props: LocationsPageProps) {
  if (props.locations.length === 0) {
    return <EmptyState text="There are no locations in this case yet." />;
  }

  return (
    <div className="locations-grid">
      {props.locations.map((location) => (
        <LocationCard key={location.id} location={location} />
      ))}
    </div>
  );
}

export default LocationsPage;
