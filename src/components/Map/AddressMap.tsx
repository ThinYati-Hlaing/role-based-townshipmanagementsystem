import React, { useState, useCallback } from "react";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

const mapContainerStyle = {
  width: "100%",
  height: "150px",
};

const defaultCenter = {
  lat: 16.8409, // Default latitude (Yangon, Myanmar)
  lng: 96.1735,
};

interface MapComponentProps {
  initialLocation?: { lat: number; lng: number };
  setMapLocation: any;
  // setMapLocation: (lat: number, lng: number | undefined) => void;
}

const googleMapsApiKey = "AIzaSyB7fbPdevYiD3SB3wmlvZ36ubTH3Y--qGE"; // Replace with your API key

const MapComponent: React.FC<MapComponentProps> = ({
  setMapLocation,
  initialLocation,
}) => {
  console.log(initialLocation, "initialLocation");
  const parsedLocation =
    initialLocation &&
    !isNaN(Number(initialLocation.lat)) &&
    !isNaN(Number(initialLocation.lng))
      ? {
          lat: Number(initialLocation.lat),
          lng: Number(initialLocation.lng),
        }
      : defaultCenter;
  const [markerPosition, setMarkerPosition] = useState(parsedLocation);

  const handleMapClick = useCallback(
    (event: google.maps.MapMouseEvent) => {
      if (event.latLng) {
        const newLocation = {
          lat: event.latLng.lat(),
          lng: event.latLng.lng(),
        };
        setMarkerPosition(newLocation);
        setMapLocation(newLocation.lat, newLocation.lng);
      }
    },
    [setMapLocation],
  );

  return (
    <LoadScript googleMapsApiKey={googleMapsApiKey}>
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        zoom={10}
        center={parsedLocation}
        onClick={handleMapClick}
      >
        <Marker position={markerPosition} />
      </GoogleMap>
    </LoadScript>
  );
};

export default MapComponent;
