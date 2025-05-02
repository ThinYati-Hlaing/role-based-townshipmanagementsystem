import { X } from "lucide-react";
import MapComponent from "../Map/AddressMap";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import { useCallback, useState } from "react";
import { useCheckInOutHistoryModal } from "@/store/useCheckInOutHistory";

const mapContainerStyle = {
  width: "500px",
  height: "200px",
};

const defaultCenter = {
  lat: 16.8409, // Default latitude (Yangon, Myanmar)
  lng: 96.1735,
};

// interface MapComponentProps {
//   setMapLocation: (lat: number, lng: number) => void;
// }

const CheckInOutHistoryModal = () => {
  const { modalOpen, setModalToggle, data, setModalData } =
    useCheckInOutHistoryModal();

  const [markerPosition, setMarkerPosition] = useState(defaultCenter);
  const [mapLocation, setMapLocation] = useState({
    lat: 16.8409,
    lng: 96.1735,
  });

  const googleMapsApiKey = "AIzaSyB7fbPdevYiD3SB3wmlvZ36ubTH3Y--qGE"; // Replace with your API key

  const handleMapClick = useCallback(
    (event: google.maps.MapMouseEvent) => {
      if (event.latLng) {
        const newLocation = {
          lat: event.latLng.lat(),
          lng: event.latLng.lng(),
        };
        setMarkerPosition(newLocation);
        setMapLocation(newLocation);
      }
    },
    [setMapLocation]
  );

  return (
    <>
      {modalOpen && (
        <div>
          <div className="fixed inset-0 bg-black opacity-50 z-30"></div>
          <div className="fixed inset-0 flex items-center justify-center z-40">
            <div className="bg-white px-5 w-[550px] rounded-lg shadow-lg">
              <div className=" flex justify-between items-center mb-2">
                <h2 className="text-sm ">Check In/Out Location</h2>
                <button type="button" onClick={() => setModalToggle(modalOpen)}>
                  <X className="w-6 h-6 text-gray-500 hover:text-black cursor-pointer" />
                </button>
              </div>
              <div className="flex flex-col items-center justify-center mb-2">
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
              </div>
              <div className="flex flex-col justify-center mb-2">
                <p className="text-sm text-gray-500">
                  {`Lat: ${mapLocation.lat}`} {`Lng: ${mapLocation.lng}`}
                </p>
              </div>

              <div className=" bg-yellow px-2 py-2 space-y-2 mb-3 ">
                <div className="flex space-x-24">
                  <p className=" ">Type</p>
                  <p className="text-gray-700">{"- " + "Check In"}</p>
                </div>

                <div className="flex space-x-4">
                  <p className="">Check Out Time</p>
                  <p className="text-gray-700">
                    {"- " + "20.2.2025 (11:00 am)"}
                  </p>
                </div>
              </div>

              <div className=" bg-yellow px-2 py-2 space-y-2 mb-3 ">
                <div className="flex space-x-24">
                  <p className=" ">Type</p>
                  <p className="text-gray-700">
                    {"- " + "Check Out (With Approval)"}
                  </p>
                </div>

                <div className="flex space-x-4">
                  <p className="">Check Out Time</p>
                  <p className="text-gray-700">
                    {"- " + "20.2.2025 (11:00 am)"}
                  </p>
                </div>
                <div className="flex space-x-24">
                  <p className="">Type</p>
                  <p className="text-gray-700">{"- " + "Location Error"}</p>
                </div>

                <div className="flex space-x-19">
                  <p className="">Reason</p>
                  <p className="text-gray-700">
                    {"- " + "Lorem ipsum dolor sit amet consectetur"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CheckInOutHistoryModal;
