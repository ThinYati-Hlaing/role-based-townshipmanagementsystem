import { useState } from "react";
import { Link } from "react-router-dom";

const pendingRequests = [
  {
    id: 1,
    name: "U Myo Thura Kyaw",
    customer: "U Kyaw",
    type: "Check In",
    time: "20/2/2025 (11:00 AM)",
    action: "detail",
  },
  {
    id: 2,
    name: "U Myo Thura Kyaw",
    customer: "U Kyaw",
    type: "Check In",
    time: "20/2/2025 (11:00 AM)",
    action: "detail",
  },
  {
    id: 3,
    name: "U Myo Thura Kyaw",
    customer: "U Kyaw",
    type: "Check In",
    time: "20/2/2025 (11:00 AM)",
    action: "detail",
  },
  {
    id: 4,
    name: "U Myo Thura Kyaw",
    customer: "U Kyaw",
    type: "Check In",
    time: "20/2/2025 (11:00 AM)",
    action: "detail",
  },
  {
    id: 5,
    name: "U Myo Thura Kyaw",
    customer: "U Kyaw",
    type: "Check In",
    time: "20/2/2025 (11:00 AM)",
    action: "detail",
  },
];

const approvedRequests = [
  {
    id: 1,
    name: "U Myo Thura Kyaw",
    customer: "U Kyaw",
    type: "Check In",
    time: "20/2/2025 (11:00 AM)",
    action: "detail",
  },
  {
    id: 2,
    name: "U Myo Thura Kyaw",
    customer: "U Kyaw",
    type: "Check In",
    time: "20/2/2025 (11:00 AM)",
    action: "detail",
  },
  {
    id: 3,
    name: "U Myo Thura Kyaw",
    customer: "U Kyaw",
    type: "Check In",
    time: "20/2/2025 (11:00 AM)",
    action: "detail",
  },
  {
    id: 4,
    name: "U Myo Thura Kyaw",
    customer: "U Kyaw",
    type: "Check In",
    time: "20/2/2025 (11:00 AM)",
    action: "detail",
  },
  {
    id: 5,
    name: "U Myo Thura Kyaw",
    customer: "U Kyaw",
    type: "Check In",
    time: "20/2/2025 (11:00 AM)",
    action: "detail",
  },
];

const rejectedRequests = [
  {
    id: 1,
    name: "U Myo Thura Kyaw",
    customer: "U Kyaw",
    type: "Check In",
    time: "20/2/2025 (11:00 AM)",
    action: "detail",
  },
  {
    id: 2,
    name: "U Myo Thura Kyaw",
    customer: "U Kyaw",
    type: "Check In",
    time: "20/2/2025 (11:00 AM)",
    action: "detail",
  },
  {
    id: 3,
    name: "U Myo Thura Kyaw",
    customer: "U Kyaw",
    type: "Check In",
    time: "20/2/2025 (11:00 AM)",
    action: "detail",
  },
  {
    id: 4,
    name: "U Myo Thura Kyaw",
    customer: "U Kyaw",
    type: "Check In",
    time: "20/2/2025 (11:00 AM)",
    action: "detail",
  },
  {
    id: 5,
    name: "U Myo Thura Kyaw",
    customer: "U Kyaw",
    type: "Check In",
    time: "20/2/2025 (11:00 AM)",
    action: "detail",
  },
];

const CheckInOutApproval = () => {
  const [activeTab, setActiveTab] = useState<
    "pending" | "approved" | "rejected"
  >("pending");

  const getCurrentData = () => {
    if (activeTab === "pending") {
      return pendingRequests;
    }
    if (activeTab === "approved") {
      return approvedRequests;
    }
    if (activeTab === "rejected") {
      return rejectedRequests;
    }
    return pendingRequests;
  };

  return (
    <div className="flex flex-col w-full px-3">
      <div className="flex flex-col justify-center bg-[#F5F5F5] px-3">
        {/* Header */}
        <div className="flex pb-3">
          <div className="flex items-center">
            <div className="flex py-2">
              <button
                className={`mr-4 border-2 border-green-200 bg-(--color-neutral-5) shadow-md shadow-neutral-400 px-3 py-1 font-bold  rounded-md shadow-b-md ${activeTab === "pending" ? "text-black font-bold" : "text-gray-500"}`}
                onClick={() => setActiveTab("pending")}
              >
                Pending Requests
              </button>
            </div>
            <div className="flex py-2">
              <button
                className={`mr-4 border-2 border-green-200 bg-(--color-neutral-5) shadow-md shadow-neutral-400 px-3 py-1 font-bold rounded-md ${activeTab === "approved" ? "text-black" : "text-gray-500"}`}
                onClick={() => setActiveTab("approved")}
              >
                Approved
              </button>
            </div>
            <div className="flex py-2 ">
              <button
                className={`mr-4 border-2 border-green-200 bg-(--color-neutral-5) shadow-md shadow-neutral-400 px-3 py-1 font-bold rounded-md ${activeTab === "rejected" ? "text-black" : "text-gray-500"}`}
                onClick={() => setActiveTab("rejected")}
              >
                Rejected
              </button>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300 bg-[#FFFFFF] shadow-lg">
            <thead>
              <tr className="bg-[#FBE9B8] text-left">
                <th className="border border-gray-300 p-3">No</th>
                <th className="border border-gray-300 p-3">Name</th>
                <th className="border border-gray-300 p-3">Customer</th>
                <th className="border border-gray-300 p-3">Type</th>
                <th className="border border-gray-300 p-3">Date & Time</th>
                <th className="border border-gray-300 p-3 text-center">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {getCurrentData()?.length > 0 ? (
                getCurrentData().map((pendingreq, index) => (
                  <tr
                    key={index}
                    className="hover:bg-(--sidebar-primary-foreground)"
                  >
                    <td className="border border-gray-300 p-3">
                      {pendingreq.id}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {pendingreq.name}
                      <div className="text-gray-500">{pendingreq.type}</div>
                    </td>
                    <td className="border border-gray-300 p-3">
                      {pendingreq.customer}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {pendingreq.type}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {pendingreq.time}
                    </td>
                    <td className="border border-gray-300 text-center">
                      <Link
                        to="/checkapprovaldetails"
                        className="cursor-pointer text-(--color-info)"
                      >
                        {pendingreq.action}
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="text-center p-4 text-gray-500">
                    No {activeTab} requests found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CheckInOutApproval;
