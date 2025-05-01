import { Link, useParams, useSearchParams } from "react-router-dom";
import userProfile from "../../assets/images/icon/profile.svg";
import MapComponent from "../Map/AddressMap";
import { useState } from "react";
import backarrow from "../../assets/images/icon/backarrow.svg";
import {
  useCreateCheckInOutApprovalMutation,
  useGetCheckInOutApprovalDetailQuery,
} from "@/services/endpoints/checkInOutApproval.api";
import { useGetProfileQuery } from "@/services/endpoints/auth.api";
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

  const { data: userFunctionAccess, isLoading } = useGetProfileQuery({});

  const userPermission =
    userFunctionAccess?.functional_access?.check_in_out_approval_permission;
  console.log("userPermission", userPermission);

  const handleApproval = async (permission: "approved" | "rejected") => {
    const token = localStorage.getItem("token");
    const data = {
      permission: permission,
      reason: remarks,
    };
    try {
      const response = await handleApprovealRequest({
        id: checkapprovalId,
        data: data,
        token: token,
      }).unwrap(); // Assuming you want to pass the token in the request
      setRemarks("");
      console.log(response, "response");
    } catch (error) {
      console.error("Error approving request:", error);
    }
  };
  return (
    <div className="flex flex-col justify-between py-3">
      <div className="flex flex-col px-4">
        <div className="flex">
          <Link
            to={`/work-item/checkapproval?status=${approvalDetail?.approval_status}`}
            className="flex space-x-3"
          >
            <img src={backarrow} className="w-[10px]" alt="arrow" />
            <span>Check In/Out Approval</span>
          </Link>
        </div>
        <div className="flex justify-start mt-4">
          <div className="w-[100px]">
            <p className="">Form Details</p>
          </div>
          <div className="flex flex-col px-4">
            <div className="flex space-x-2 mb-4">
              <img
                src={userProfile}
                className="w-[50px] h-[50px]"
                alt="profile"
              />
              <div>
                <p>{approvalDetail?.employee?.name}</p>
                <p>09 695584631</p>
              </div>
            </div>
            <MapComponent setMapLocation={() => {}} />
            <div className="">
              <div className="space-y-0">
                <div className="flex space-x-22">
                  <p className="font-semibold ">Task</p>
                  <p className="text-gray-700">
                    {"- " + approvalDetail?.task?.name}
                  </p>
                </div>

                <div className="flex space-x-5">
                  <p className="font-semibold">Check in Time</p>
                  <p className="text-gray-700">{"- " + approvalDetail?.time}</p>
                </div>
                <div className="flex space-x-22">
                  <p className="font-semibold">Type</p>
                  <p className="text-gray-700">{"- " + approvalDetail?.type}</p>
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
                        className="w-[400px] p-2 border border-(--color-green-300) rounded mt-1"
                        rows={3}
                        value={remarks}
                        onChange={(e) => setRemarks(e.target.value)}
                        placeholder="Remarks*"
                      />
                    </div>
                    <div className="flex space-x-2 mt-1">
                      <button
                        onClick={() => handleApproval("rejected")}
                        className=" w-[200px] px-4 text-(--color-danger) rounded border border-(--color-danger) cursor-pointer"
                      >
                        Reject
                      </button>
                      <button
                        onClick={() => handleApproval("approved")}
                        className=" w-[200px] px-4 text-(--color-green-300) rounded border border-(--color-green-300) cursor-pointer"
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
