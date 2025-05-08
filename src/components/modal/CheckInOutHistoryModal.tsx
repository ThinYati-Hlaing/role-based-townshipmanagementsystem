import { X } from "lucide-react";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import { useEffect, useState } from "react";
import { useCheckInOutHistoryModal } from "@/store/useCheckInOutHistory";
import localIcon from "../../assets/index";
import { CheckInOutApprovalType } from "@/types/checkInOutApproval";

const mapContainerStyle = {
  width: "500px",
  height: "200px",
};

const defaultCenter = {
  lat: 16.8409, // Default latitude (Yangon, Myanmar)
  lng: 96.1735,
};

const CheckInOutHistoryModal = ({
  checkInOutData,
}: {
  checkInOutData: CheckInOutApprovalType | undefined;
}) => {
  console.log(checkInOutData, "checkInOutData");
  const { modalOpen, setModalToggle, data } = useCheckInOutHistoryModal();

  const [mapLocation, setMapLocation] = useState({
    lat: checkInOutData?.latitude as number,
    lng: checkInOutData?.longitude as number,
  });

  const [customerLocation, setCustomerLocation] = useState<
    { lat: number; lng: number }[]
  >([]);
  console.log("customerLocation", customerLocation);

  console.log("mapLocation", mapLocation);

  useEffect(() => {
    if (checkInOutData?.latitude && checkInOutData?.longitude) {
      setMapLocation({
        lat: checkInOutData.latitude as number,
        lng: checkInOutData.longitude as number,
      });
    }
  }, [checkInOutData]);

  useEffect(() => {
    if (Array.isArray(checkInOutData?.customer_location)) {
      const locations = checkInOutData.customer_location.map((location) => ({
        lat: location.latitude as number,
        lng: location.longitude as number,
      }));
      setCustomerLocation(locations);
    } else {
      setCustomerLocation([]);
    }
  }, [checkInOutData?.customer_location]);
  console.log(customerLocation, "customerLocation");

  const googleMapsApiKey = "AIzaSyB7fbPdevYiD3SB3wmlvZ36ubTH3Y--qGE";

  if (!modalOpen) return null;

  const formatDateTime = (dateTimeString: string | undefined): string => {
    if (!dateTimeString) return "";

    const date = new Date(dateTimeString);
    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0"); // Months are 0-indexed
    const year = date.getFullYear();

    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, "0");
    const ampm = hours >= 12 ? "pm" : "am";
    hours = hours % 12 || 12; // Convert to 12-hour format

    return `${day}.${month}.${year} (${hours}:${minutes} ${ampm})`;
  };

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
                {checkInOutData && (
                  <LoadScript googleMapsApiKey={googleMapsApiKey}>
                    <GoogleMap
                      mapContainerStyle={mapContainerStyle}
                      zoom={10}
                      center={{
                        lat: mapLocation.lat,
                        lng: mapLocation.lng,
                      }}
                    >
                      <Marker
                        position={{
                          lat: mapLocation.lat,
                          lng: mapLocation.lng,
                        }}
                        icon={{
                          url:
                            checkInOutData.with_approval === true
                              ? localIcon.WithApprovalCustomerLocationMapMarker
                              : localIcon.approveCustomerLocationMapMarker,
                        }}
                      />

                      {customerLocation.map((location, index) => (
                        <Marker
                          key={index}
                          position={{
                            lat: location.lat,
                            lng: location.lng,
                          }}
                          icon={{
                            url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
                              <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80">
                                <circle cx="40" cy="40" r="40" fill="rgba(138,214,175,0.5)" />
                                 <image href="${localIcon.approveLocationMapMarker}" x="30" y="30" height="20" width="20" />
                              </svg>
                            `)}`,
                          }}
                        />
                      ))}
                    </GoogleMap>
                  </LoadScript>
                )}
              </div>
              <div className="flex flex-col justify-center mb-2">
                <p className="text-sm text-gray-500">
                  {`Lat: ${mapLocation.lat}`} {`Lng: ${mapLocation.lng}`}
                </p>
              </div>

              {data?.with_approval === false && (
                <div className=" bg-yellow px-2 py-2 space-y-2 mb-3 ">
                  <div className="flex space-x-24">
                    <p className=" ">Type</p>
                    <p className="text-gray-700">
                      {"- " +
                        (data?.type
                          ?.replace(/_/g, " ")
                          .replace(/\b\w/g, (char: string) =>
                            char.toUpperCase()
                          ) || "")}
                    </p>
                  </div>

                  <div className="flex space-x-4">
                    <p className="">Check Out Time</p>
                    <p className="text-gray-700">
                      {"- " + formatDateTime(data?.time)}
                    </p>
                  </div>
                </div>
              )}

              {data?.with_approval === true && (
                <div className=" bg-yellow px-2 py-2 space-y-2 mb-3 ">
                  <div className="flex space-x-24">
                    <p className=" ">Type</p>
                    <p className="text-gray-700">
                      {"- " +
                        (data?.type
                          ?.replace(/_/g, " ")
                          .replace(/\b\w/g, (char: string) =>
                            char.toUpperCase()
                          ) || "") +
                        " (With Approval)"}
                    </p>
                  </div>

                  <div className="flex space-x-4">
                    <p className="">Check Out Time</p>
                    <p className="text-gray-700">
                      {"- " + formatDateTime(data?.time)}
                    </p>
                  </div>
                  <div className="flex space-x-24">
                    <p className="">Type</p>
                    <p className="text-gray-700">
                      {"- " + data?.reason_type?.name}
                    </p>
                  </div>

                  <div className="flex space-x-19">
                    <p className="">Reason</p>
                    <p className="text-gray-700">{"- " + data?.reason}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CheckInOutHistoryModal;
