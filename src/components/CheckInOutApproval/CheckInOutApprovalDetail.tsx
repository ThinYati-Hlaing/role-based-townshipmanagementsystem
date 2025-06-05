import { Link, useParams, useSearchParams } from "react-router-dom";
import userProfile from "../../assets/images/icon/profile.svg";
import { useEffect, useState } from "react";
import backarrow from "../../assets/images/icon/backarrow.svg";
import {
  useCreateCheckInOutApprovalMutation,
  useGetCheckInOutApprovalDetailQuery,
} from "@/services/endpoints/checkInOutApproval.api";
import localIcon from "../../assets/index";
import { useGetProfileQuery } from "@/services/endpoints/auth.api";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
const CheckInOutApprovalDetail = () => {
  const [remarks, setRemarks] = useState("");
  const [searchParams] = useSearchParams();
  const statusParam = searchParams.get("status");

  const { checkapprovalId } = useParams();
  const { data: approvalDetail } = useGetCheckInOutApprovalDetailQuery(
    { id: checkapprovalId },
    { skip: !checkapprovalId }
  );

  const [handleApprovealRequest] = useCreateCheckInOutApprovalMutation();

  const { data: userFunctionAccess } = useGetProfileQuery({});

  const googleMapsApiKey = "AIzaSyB7fbPdevYiD3SB3wmlvZ36ubTH3Y--qGE"; // Replace with your API key

  const mapContainerStyle = {
    width: "680px",
    height: "300px",
  };

  const userPermission =
    userFunctionAccess?.functional_access?.check_in_out_approval_permission;

  const handleApproval = async (permission: "approved" | "rejected") => {
    const token = localStorage.getItem("token");
    const data = {
      permission: permission,
      reason: remarks,
    };
    try {
      await handleApprovealRequest({
        id: checkapprovalId,
        data: data,
        token: token,
      }).unwrap(); // Assuming you want to pass the token in the request
      setRemarks("");
    } catch (error) {
      console.error("Error approving request:", error);
    }
  };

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

  const [mapLocation, setMapLocation] = useState({
    lat: approvalDetail?.latitude as number,
    lng: approvalDetail?.longitude as number,
  });

  const [customerLocation, setCustomerLocation] = useState<
    { lat: number; lng: number }[]
  >([]);

  useEffect(() => {
    if (approvalDetail?.latitude && approvalDetail?.longitude) {
      setMapLocation({
        lat: approvalDetail.latitude as number,
        lng: approvalDetail.longitude as number,
      });
    }
  }, [approvalDetail]);

  useEffect(() => {
    if (Array.isArray(approvalDetail?.customer_location)) {
      const locations = approvalDetail.customer_location.map((location) => ({
        lat: location.latitude as number,
        lng: location.longitude as number,
      }));
      setCustomerLocation(locations);
    } else {
      setCustomerLocation([]);
    }
  }, [approvalDetail?.customer_location]);

  return (
    <div className="flex flex-col justify-between py-3">
      <div className="flex flex-col px-4">
        <div className="flex py-1">
          <Link
            to={`/work-item/checkapproval?status=${approvalDetail?.approval_status}`}
            className="flex space-x-3"
          >
            <img src={backarrow} className="w-[10px]" alt="arrow" />
            <span className="font-semibold">Check In/Out Approval</span>
          </Link>
        </div>
        <div className="mt-4 flex">
          <div className="w-[100px] ">
            <p className="font-[600]">Form Details</p>
          </div>
          <div className="flex flex-col px-4 ml-16">
            <div className="mb-4 flex space-x-2">
              <img
                src={userProfile}
                className="h-[50px] w-[50px]"
                alt="profile"
              />
              <div>
                <p>{approvalDetail?.employee?.name}</p>
                <p>09 695584631</p>
              </div>
            </div>
            {approvalDetail && (
              <LoadScript googleMapsApiKey={googleMapsApiKey}>
                <GoogleMap
                  mapContainerStyle={mapContainerStyle}
                  zoom={10}
                  center={{
                    lat: mapLocation.lat,
                    lng: mapLocation.lng,
                  }}
                  options={{
                    styles: [
                      {
                        featureType: "poi.attraction",
                        elementType: "all",
                        stylers: [
                          {
                            visibility: "off",
                          },
                          {
                            featuredType: "poi.user_defined",
                            elementType: "all",
                            stylers: [
                              {
                                visibility: "off",
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  }}
                >
                  <Marker
                    position={{
                      lat: mapLocation.lat,
                      lng: mapLocation.lng,
                    }}
                    icon={{
                      url: localIcon.WithApprovalCustomerLocationMapMarker,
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
                                             <image href="${localIcon.approvelLocationMapMarker}" x="30" y="30" height="20" width="20" />
                                          </svg>
                                        `)}`,
                      }}
                    />
                  ))}
                </GoogleMap>
              </LoadScript>
            )}
            <div className="flex flex-col mt-2 justify-center">
              <p className="text-sm text-gray-500">
                {`Lat: ${mapLocation.lat}`} {`Lng: ${mapLocation.lng}`}
              </p>
            </div>

            <div className="mt-4">
              <div className="space-y-1">
                <div className="flex space-x-22">
                  <p className="font-semibold">Task</p>
                  <p className="text-gray-700">
                    {"- " + approvalDetail?.task?.name}
                  </p>
                </div>

                <div className="flex space-x-5">
                  <p className="font-semibold">Check in Time</p>
                  <p className="text-gray-700">
                    {"- " + formatDateTime(approvalDetail?.time)}
                  </p>
                </div>
                <div className="flex space-x-22">
                  <p className="font-semibold">Type</p>
                  <p className="text-gray-700">
                    {"- " +
                      approvalDetail?.type
                        ?.replace(/_/g, " ")
                        .replace(/\b\w/g, (char: string) => char.toUpperCase())}
                  </p>
                </div>

                <div className="flex space-x-17">
                  <p className="font-semibold">Reason</p>
                  <p className="text-gray-700">
                    {"- " + approvalDetail?.reason}
                  </p>
                </div>

                {userPermission === true && statusParam === "pending" && (
                  <div>
                    <div>
                      <textarea
                        className="mt-1 w-full rounded border border-(--color-green-300) p-2"
                        rows={3}
                        value={remarks}
                        onChange={(e) => setRemarks(e.target.value)}
                        placeholder="Remarks*"
                      />
                    </div>
                    <div className="mt-1 flex space-x-2">
                      <button
                        onClick={() => handleApproval("rejected")}
                        className="w-full p-1 cursor-pointer rounded border border-(--color-danger) px-4 text-(--color-danger)"
                      >
                        Reject
                      </button>
                      <button
                        onClick={() => handleApproval("approved")}
                        className="w-full p-1 cursor-pointer rounded border border-(--color-green-300) px-4 text-(--color-green-300)"
                      >
                        Approve
                      </button>
                    </div>
                  </div>
                )}

                {userPermission === true &&
                  (statusParam === "approved" ||
                    statusParam === "rejected") && (
                    <div className="flex space-x-17">
                      <p className="font-semibold">Remark</p>
                      <p className="text-gray-700">
                        {"- " + approvalDetail?.approval_reason}
                      </p>
                    </div>
                  )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckInOutApprovalDetail;
