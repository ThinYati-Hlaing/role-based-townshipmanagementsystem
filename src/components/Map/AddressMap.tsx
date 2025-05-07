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
  // setMapLocation: any;
  setMapLocation: (lat: number, lng: number | undefined) => void;
}

const googleMapsApiKey = "AIzaSyB7fbPdevYiD3SB3wmlvZ36ubTH3Y--qGE"; // Replace with your API key

const MapComponent: React.FC<MapComponentProps> = ({ setMapLocation }) => {
  const [markerPosition, setMarkerPosition] = useState(defaultCenter);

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
        center={markerPosition}
        onClick={handleMapClick}
      >
        <Marker position={markerPosition} />
      </GoogleMap>
    </LoadScript>
  );
};

export default MapComponent;
