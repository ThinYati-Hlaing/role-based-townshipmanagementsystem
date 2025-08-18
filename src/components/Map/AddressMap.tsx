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
  setMapLocation: (lat: number, lng: number) => void;
}

const googleMapsApiKey = "AIzaSyB7fbPdevYiD3SB3wmlvZ36ubTH3Y--qGE";

// Define Myanmar boundaries
const myanmarBounds: google.maps.LatLngBoundsLiteral = {
  north: 28.547835,
  south: 9.784742,
  west: 92.172697,
  east: 101.170105,
};

const MapComponent: React.FC<MapComponentProps> = ({
  setMapLocation,
  initialLocation,
}) => {
  const [markerPosition, setMarkerPosition] =
    useState<google.maps.LatLngLiteral | null>(initialLocation ?? null);

  const handleMapClick = (event: google.maps.MapMouseEvent) => {
    if (!event.latLng) return;
    const lat = event.latLng.lat();
    const lng = event.latLng.lng();
    setMarkerPosition({ lat, lng });
    setMapLocation(lat, lng);
  };

  const handleMapLoad = (map: google.maps.Map) => {
    if (markerPosition) {
      map.setCenter(markerPosition);
      map.setZoom(16);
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
        options={{
          restriction: {
            latLngBounds: myanmarBounds,
            strictBounds: true,
          },
          minZoom: 6,
          maxZoom: 18,
        }}
      >
        {markerPosition && <Marker position={markerPosition} />}
      </GoogleMap>
    </LoadScript>
  );
};

export default MapComponent;
