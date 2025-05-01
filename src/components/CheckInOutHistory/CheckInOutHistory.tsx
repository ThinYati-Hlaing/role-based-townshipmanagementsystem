import { useGetCheckInOutApprovalQuery } from "@/services/endpoints/checkInOutApproval.api";
import { useTownshipStore } from "@/store/useTownshipStore";
import React, { useState } from "react";
import { Link } from "react-router-dom";

const years = Array.from({ length: 11 }, (_, i) => 2020 + i);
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

  const currentDate = new Date();
  const [year, setYear] = useState(currentDate.getFullYear());
  const [month, setMonth] = useState(currentDate.getMonth() + 1);

  const { data: approvals } = useGetCheckInOutApprovalQuery({
    township_id: checkInOuttownshipId,
    approval_status: "pending",
    month: month,
    year: year,
  });

  console.log("approvals", approvals);

  // const approvals = [
  //   {
  //     id: 1,
  //     customer: {
  //       name: "John Doe",
  //       type: "Customer",
  //     },
  //     task: "Task 1",
  //     type: "Check In",
  //     status: "Pending",
  //     time: "2023-10-01 (10:00 AM)",
  //     action: "Location",
  //   },
  //   {
  //     id: 2,
  //     customer: {
  //       name: "John Doe",
  //       type: "Customer",
  //     },
  //     task: "Task 1",
  //     type: "Check In",
  //     status: "Pending",
  //     time: "2023-10-01 (10:00 AM)",
  //     action: "Location",
  //   },
  //   {
  //     id: 3,
  //     customer: {
  //       name: "John Doe",
  //       type: "Customer",
  //     },
  //     task: "Task 1",
  //     type: "Check In",
  //     status: "Pending",
  //     time: "2023-10-01 (10:00 AM)",
  //     action: "Location",
  //   },
  //   {
  //     id: 4,
  //     customer: {
  //       name: "John Doe",
  //       type: "Customer",
  //     },
  //     task: "Task 1",
  //     type: "Check In",
  //     status: "Pending",
  //     time: "2023-10-01 (10:00 AM)",
  //     action: "Location",
  //   },
  // ];
  return (
    <div className="flex flex-col gap-2 bg-[#F5F5F5] p-2 mx-3 rounded-md shadow-md">
      {/* Header */}
      <div className=" flex justify-between items-center py-2">
        <div>
          <p>Check In/Out History</p>
        </div>
        <div>
          <select
            name=""
            id=""
            className="border border-green-300 px-4 py-1 rounded-md mr-2"
          >
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>

          <select
            name=""
            id=""
            className="border border-green-300 px-4 py-1 rounded-md mr-2"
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
            {approvals?.data?.map((pendingreq, index) => (
              <tr
                key={index}
                className="hover:bg-(--sidebar-primary-foreground)"
              >
                <td className="border border-gray-300 p-3">{index + 1}</td>
                <td className="border border-gray-300 p-3">
                  {pendingreq?.customer?.name}
                  <div className="text-gray-500">
                    {pendingreq?.customer?.type}
                  </div>
                </td>
                <td className="border border-gray-300 p-3">
                  {pendingreq?.task}
                </td>
                <td className="border border-gray-300 p-3">
                  {pendingreq?.type}
                </td>
                <td className="border border-gray-300 p-3">
                  {pendingreq?.status}
                </td>
                <td className="border border-gray-300 p-3">
                  {pendingreq?.time}
                </td>
                <td className="border border-gray-300 text-center">
                  <Link
                    to={`/work-item/checkapprovaldetails/${pendingreq?.id}?status=${status}`}
                    className="cursor-pointer text-(--color-info)"
                  >
                    Location
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CheckInOutHistory;
