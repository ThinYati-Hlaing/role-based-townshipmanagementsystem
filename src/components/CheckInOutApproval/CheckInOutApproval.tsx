import { useGetCheckInOutApprovalQuery } from "@/services/endpoints/checkInOutApproval.api";
import { useTownshipStore } from "@/store/useTownshipStore";
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

const CheckInOutApproval = () => {
  const { checkInOuttownshipId } = useTownshipStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const statusParam = searchParams.get("status") || "pending";
  const [status, setStatus] = useState(statusParam);

  const { data: approvals } = useGetCheckInOutApprovalQuery(
    {
      township_id: checkInOuttownshipId,
      approval_status: status,
      with_approval: true,
    },
    {
      skip: !checkInOuttownshipId,
    }
  );
  const statusMapping = {
    "Pending Requests": "pending",
    Approved: "approved",
    Rejected: "rejected",
  };

  useEffect(() => {
    setSearchParams({ status });
  }, [status, setSearchParams]);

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
    <div className="flex flex-col w-full px-3">
      <div className="flex flex-col justify-center bg-[#F5F5F5] px-3">
        {/* Header */}
        <div className="flex items-center">
          {Object.entries(statusMapping)?.map(([key, value], index) => (
            <div className="flex py-2" key={index}>
              <button
                onClick={() => setStatus(value)}
                className={`mr-4 border-2 ${status === value ? "border-green-200" : "border-gray-200"} bg-(--color-neutral-5) shadow-md shadow-neutral-400 px-3 py-1 font-bold  rounded-md shadow-b-md`}
              >
                {key}
              </button>
            </div>
          ))}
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
              {approvals?.data?.map((pendingreq, index) => (
                <tr
                  key={index}
                  className="hover:bg-(--sidebar-primary-foreground)"
                >
                  <td className="border border-gray-300 p-3">{index + 1}</td>
                  <td className="border border-gray-300 p-3">
                    {pendingreq?.employee?.name}
                    <div className="text-gray-500 text-sm">
                      {pendingreq?.employee?.user_role?.name}
                    </div>
                  </td>
                  <td className="border border-gray-300 p-3">
                    {pendingreq?.customer?.name}
                  </td>
                  <td className="border border-gray-300 p-3">
                    {pendingreq?.type
                      ?.replace(/_/g, " ")
                      .replace(/\b\w/g, (char: string) => char.toUpperCase())}
                  </td>
                  <td className="border border-gray-300 p-3">
                    {formatDateTime(pendingreq?.time)}
                  </td>
                  <td className="border border-gray-300 text-center">
                    <Link
                      to={`/work-item/checkapprovaldetails/${pendingreq?.id}?status=${status}`}
                      className="cursor-pointer text-(--color-info)"
                    >
                      detail
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CheckInOutApproval;
