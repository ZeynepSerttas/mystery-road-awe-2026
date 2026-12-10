import type { Location } from "../../types";
import LocationCard from "./LocationCard";

type LocationsPageProps = {
  locations: Location[];
};

function LocationsPage(props: LocationsPageProps) {
  return (
    <div className="locations-grid">
      {props.locations.map((location) => (
        <LocationCard key={location.id} location={location} />
      ))}
    </div>
  );
}

export default LocationsPage;
