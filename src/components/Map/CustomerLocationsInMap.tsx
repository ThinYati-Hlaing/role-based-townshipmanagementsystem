import React from "react";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import localIcon from "../../assets/index";
const mapContainerStyle = {
  width: "100%",
  height: "100%",
};

const defaultCenter = {
  lat: 16.8409,
  lng: 96.1735,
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
  location_name: string;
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
  return (
    <LoadScript googleMapsApiKey={googleMapsApiKey}>
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        zoom={10}
        center={defaultCenter}
      >
        {customerLocations?.map((customer) => (
          <Marker
            key={customer.id}
            position={{ lat: customer.latitude, lng: customer.longitude }}
            onClick={() => handleMarkerClick(customer)}
            icon={{
              url: localIcon.customMarker,
            }}
          />
        ))}

        {selectedCustomer && (
          <div className="absolute top-10 right-4 z-10 w-60 space-y-2 rounded-lg bg-white p-4 shadow-lg">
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
