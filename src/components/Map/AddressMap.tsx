import React, { useState } from "react";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

const mapContainerStyle = {
  width: "100%",
  height: "150px",
};

interface MapComponentProps {
  initialLocation?: {
    lat: number;
    lng: number;
  };
  setMapLocation: any;
}

const googleMapsApiKey = "AIzaSyB7fbPdevYiD3SB3wmlvZ36ubTH3Y--qGE";

const MapComponent: React.FC<MapComponentProps> = ({
  setMapLocation,
  initialLocation,
}) => {
  const [markerPosition, setMarkerPosition] =
    useState<google.maps.LatLngLiteral | null>(initialLocation ?? null);
  console.log(markerPosition, "markerPosition");

  const handleMapClick = (event: google.maps.MapMouseEvent) => {
    if (!event.latLng) return;
    const lat = event.latLng.lat();
    const lng = event.latLng.lng();
    setMarkerPosition({ lat, lng });
    setMapLocation(lat, lng);
  };

  const handleMapLoad = (map: google.maps.Map) => {
    if (markerPosition) {
      map.setCenter(markerPosition); // or use map.panTo(markerPosition);
      map.setZoom(16); // Set a close zoom so it's visible in small height
    }
  };

  return (
    <LoadScript googleMapsApiKey={googleMapsApiKey}>
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        zoom={10}
        center={markerPosition ?? { lat: 16.8, lng: 96.15 }}
        onClick={handleMapClick}
        onLoad={handleMapLoad}
      >
        {markerPosition && <Marker position={markerPosition} />}
      </GoogleMap>
    </LoadScript>
  );
};

export default MapComponent;
