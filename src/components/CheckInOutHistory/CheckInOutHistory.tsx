import { useGetCheckInOutApprovalQuery } from "@/services/endpoints/checkInOutApproval.api";
import { useTownshipStore } from "@/store/useTownshipStore";
import { useState } from "react";
import CheckInOutHistoryModal from "../modal/CheckInOutHistoryModal";
import { useCheckInOutHistoryModal } from "@/store/useCheckInOutHistory";
import { useGetCheckInOutApprovalDetailQuery } from "@/services/endpoints/checkInOutApproval.api";
import { useGetProfileQuery } from "@/services/endpoints/auth.api";
import { useSearchParams } from "react-router-dom";
import Pagination from "../Pagination/Pagination";

const years = Array.from({ length: 6 }, (_, i) => 2020 + i).sort(
  (a, b) => b - a
);
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const CheckInOutHistory = () => {
  const { checkInOuttownshipId } = useTownshipStore();
  console.log("checkInOuttownshipId", checkInOuttownshipId);

  const currentDate = new Date();
  const [searchParams] = useSearchParams();
  const employeeId = searchParams.get("employeeId");
  console.log("employeeId", employeeId);
  const [year, setYear] = useState(currentDate.getFullYear());
  const [month, setMonth] = useState(currentDate.getMonth() + 1); // Months are zero-based in JavaScript
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const regionId = searchParams.get("region");
  const townshipId = regionId ? Number(regionId) : checkInOuttownshipId;

  console.log("regionId", regionId);
  console.log("townshipId", townshipId);
  const { modalOpen, setModalToggle, setModalData, data } =
    useCheckInOutHistoryModal();
  console.log("month", month);
  console.log("year", year);

  const { data: userProfile } = useGetProfileQuery({});

  console.log("userProfile", userProfile?.id);

  const { data: approvals } = useGetCheckInOutApprovalQuery(
    {
      page_no: currentPage,
      per_page: perPage,
      township_id: townshipId,
      my_attendance: true,
      employee_id: employeeId || userProfile?.id,
      month: month,
      year: year,
    },
    {
      skip: !checkInOuttownshipId,
    }
  );

  const { data: checkInOutData } = useGetCheckInOutApprovalDetailQuery(
    {
      id: data?.id,
    },
    {
      skip: !data?.id,
    }
  );

  const handleOpenModal = (data: any) => {
    setModalToggle(modalOpen);
    setModalData(data);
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

  return (
    <div className="mx-3 flex flex-col gap-2 rounded-md bg-[#F5F5F5] p-2 shadow-md">
      {/* Header */}
      <div className="flex items-center justify-between py-2">
        <div>
          <p>Check In/Out History</p>
        </div>
        <div>
          <select
            name="year"
            id=" year"
            onChange={(e) => setYear(parseInt(e.target.value))}
            value={year}
            className="mr-2 rounded-md border border-green-300 px-4 py-1"
          >
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>

          <select
            name="month"
            id="month"
            value={month}
            onChange={(e) => setMonth(Number(e.target.value))}
            className="mr-2 rounded-md border border-green-300 px-4 py-1"
          >
            {months.map((month, index) => (
              <option key={index} value={index + 1}>
                {month}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300 bg-[#FFFFFF] shadow-lg">
          <thead>
            <tr className="bg-[#FBE9B8] text-left">
              <th className="border border-gray-300 p-3">No</th>
              <th className="border border-gray-300 p-3">Customer</th>
              <th className="border border-gray-300 p-3">Task</th>
              <th className="border border-gray-300 p-3">Type</th>
              <th className="border border-gray-300 p-3">Status</th>
              <th className="border border-gray-300 p-3 text-center">
                Date & Times
              </th>
              <th className="border border-gray-300 p-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {approvals?.data && approvals?.data?.length > 0 ? (
              approvals?.data?.map((pendingreq, index) => (
                <tr
                  key={index}
                  className="hover:bg-(--sidebar-primary-foreground)"
                >
                  <td className="border border-gray-300 p-3">
                    {(currentPage - 1) * perPage + index + 1}
                  </td>
                  <td className="border border-gray-300 p-3">
                    {pendingreq?.customer?.name}
                    <div className="text-gray-500">
                      {pendingreq?.customer?.type}
                    </div>
                  </td>
                  <td className="border border-gray-300 p-3">
                    {pendingreq?.task?.name}
                  </td>
                  <td className="border border-gray-300 p-3">
                    {(pendingreq?.type
                      ?.replace(/_/g, " ")
                      .replace(/\b\w/g, (char: string) => char.toUpperCase()) ||
                      "") +
                      (pendingreq?.with_approval ? " (with approval)" : "")}
                  </td>
                  <td className="flex items-center gap-2 border border-gray-300 p-3">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        pendingreq?.approval_status === "approved"
                          ? "bg-green-500"
                          : pendingreq?.approval_status === "pending"
                            ? "bg-orange-400"
                            : "bg-red-600"
                      }`}
                    ></span>
                    {pendingreq?.approval_status?.replace(
                      /\b\w/g,
                      (char: string) => char.toUpperCase()
                    )}
                  </td>
                  <td className="border border-gray-300 p-3">
                    {formatDateTime(pendingreq?.time)}
                  </td>
                  <td className="border border-gray-300 text-center">
                    <div
                      onClick={() => {
                        handleOpenModal(pendingreq);
                      }}
                      className="cursor-pointer text-(--color-info) underline"
                    >
                      Location
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={7}
                  className="border border-gray-300 p-3 text-center text-gray-500"
                >
                  No data found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {(approvals?.total_pages ?? 0) > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={approvals?.total_pages ?? 0}
            perPage={perPage}
            totalItems={approvals?.total_items ?? 0}
            onPageChange={(page) => setCurrentPage(page)}
            onPerPageChange={(perPage) => {
              setPerPage(perPage);
              setCurrentPage(1);
            }}
          />
        )}
      </div>
      {checkInOutData && (
        <CheckInOutHistoryModal checkInOutData={checkInOutData} />
      )}
    </div>
  );
};

export default CheckInOutHistory;
