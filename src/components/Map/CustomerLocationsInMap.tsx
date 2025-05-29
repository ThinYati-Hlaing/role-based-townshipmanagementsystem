import React, { useState } from "react";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import localIcon from "../../assets/index";
const mapContainerStyle = {
  width: "100%",
  height: "100%",
};

interface CustomerLocation {
  id: number;
  customer: {
    id: number;
    name: string;
    type: { id: number; type_name: string };
    crop: [{ id: number; crop_name: string }];
    create_uid: {
      id: number;
      name: string;
    };
    phone: string;
  };
  title: string;
  address: string;
  latitude: number;
  longitude: number;
}

interface MapComponentProps {
  customerLocations: CustomerLocation[];
  handleMarkerClick: (customerLocation: CustomerLocation) => void;
  selectedCustomer: CustomerLocation | null;
  setSelectedCustomer: (customerLocation: CustomerLocation | null) => void;
}

const googleMapsApiKey = "AIzaSyB7fbPdevYiD3SB3wmlvZ36ubTH3Y--qGE";

const CustomerLocationsInMap: React.FC<MapComponentProps> = ({
  customerLocations,
  handleMarkerClick,
  selectedCustomer,
  setSelectedCustomer,
}) => {
  const [mapRef, setMapRef] = useState<google.maps.Map | null>(null);

  const defaultCenter = customerLocations?.length
    ? {
        lat: customerLocations[0].latitude,
        lng: customerLocations[0].longitude,
      }
    : { lat: 16.8409, lng: 96.1735 };

  const onMapLoad = (map: google.maps.Map) => {
    setMapRef(map);

    // Fit bounds to all markers
    if (customerLocations?.length) {
      const bounds = new window.google.maps.LatLngBounds();
      customerLocations.forEach((loc) => {
        bounds.extend({ lat: loc.latitude, lng: loc.longitude });
      });
      map.fitBounds(bounds);
    }
  };

  return (
    <LoadScript googleMapsApiKey={googleMapsApiKey}>
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        zoom={15}
        onLoad={onMapLoad}
        center={defaultCenter}
      >
        {mapRef &&
          customerLocations?.map((customer) => (
            <Marker
              key={customer.id}
              position={{ lat: customer.latitude, lng: customer.longitude }}
              onClick={() => handleMarkerClick(customer)}
              icon={{
                url: localIcon.customMarker,
                labelOrigin: new google.maps.Point(0, -30), // Use google.maps.Point, not window.google
                scaledSize: new google.maps.Size(30, 30),
              }}
              label={{
                text: `${customer.customer.name} (${customer.customer.type.type_name})`,
                color: "#000",
                fontSize: "14px",
                fontWeight: "bold",
              }}
            />
          ))}

        {selectedCustomer && (
          <div className="absolute top-10 right-4 z-10 w-60 space-y-4 rounded-lg bg-white p-4 shadow-lg">
            <div className="flex flex-row items-center justify-between">
              <div className="flex flex-row items-center gap-2">
                <img
                  src={localIcon?.Simplification}
                  alt="profile"
                  width={30}
                  height={30}
                />
                <span className="sub-title-2 text-lg font-bold">
                  {selectedCustomer?.customer?.name}(
                  {selectedCustomer?.customer?.type?.type_name})
                </span>
              </div>
              <img
                src={localIcon.BlackClose}
                alt=""
                onClick={() => setSelectedCustomer(null)}
                className="cursor-pointer"
                width={20}
                height={20}
              />
            </div>
            <div className="body-3 flex flex-row items-center gap-2">
              <img src={localIcon?.phone} alt="" />
              <p>{selectedCustomer.customer?.phone}</p>
            </div>
            <div className="body-3 flex flex-row items-center gap-2">
              <img src={localIcon?.plant} alt="" />
              <p>
                {selectedCustomer?.customer?.crop
                  ?.map((crop) => crop.crop_name)
                  .join(", ")}
              </p>
            </div>
            <div className="body-3 flex flex-row items-center gap-2">
              <img src={localIcon?.link} alt="" />
              <p>
                <span className="font-bold">Created By </span>
                {selectedCustomer?.customer?.create_uid?.name}
              </p>
            </div>
            <div className="body-3 flex flex-row items-center gap-2">
              <img src={localIcon?.location} alt="" />
              <span className="font-bold">Address:</span>
            </div>
            <p className="ml-4"> {selectedCustomer?.address}</p>
          </div>
        )}
      </GoogleMap>
    </LoadScript>
  );
};

export default CustomerLocationsInMap;
