import { useGetCheckInOutApprovalQuery } from "@/services/endpoints/checkInOutApproval.api";
import { useTownshipStore } from "@/store/useTownshipStore";
import { useState } from "react";
// import { Link } from "react-router-dom";
import CheckInOutHistoryModal from "../modal/CheckInOutHistoryModal";
// import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import { useCheckInOutHistoryModal } from "@/store/useCheckInOutHistory";

// const mapContainerStyle = {
//   width: "400px",
//   height: "200px",
// };

// const defaultCenter = {
//   lat: 16.8409, // Default latitude (Yangon, Myanmar)
//   lng: 96.1735,
// };

// interface MapComponentProps {
//   setMapLocation: (lat: number, lng: number) => void;
// }

// const googleMapsApiKey = "AIzaSyB7fbPdevYiD3SB3wmlvZ36ubTH3Y--qGE"; // Replace with your API key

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
  console.log("checkInOuttownshipId", checkInOuttownshipId);

  const currentDate = new Date();
  const [year, setYear] = useState(currentDate.getFullYear());
  const [month, setMonth] = useState(3); // Months are zero-based in JavaScript

  // const [modalOpen, setModalOpen] = useState(false);

  const { modalOpen, setModalToggle, setModalData } =
    useCheckInOutHistoryModal();
  console.log("month", month);
  console.log("year", year);

  const { data: approvals } = useGetCheckInOutApprovalQuery(
    {
      township_id: checkInOuttownshipId,
      my_attendance: true,
      month: month,
      year: year,
    },
    {
      skip: !checkInOuttownshipId,
    },
  );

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

  const handleOpenModal = (data: any) => {
    setModalToggle(modalOpen);
    setModalData(data);
  };

  // const hanldeCloseModal = () => {
  //   setModalOpen(false);
  // };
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
                  {pendingreq?.task?.name}
                </td>
                <td className="border border-gray-300 p-3">
                  {pendingreq?.type}
                </td>
                <td className="border border-gray-300 p-3">
                  {pendingreq?.approval_status}
                </td>
                <td className="border border-gray-300 p-3">
                  {pendingreq?.time}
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
            ))}
          </tbody>
        </table>
      </div>
      <CheckInOutHistoryModal />
    </div>
  );
};

export default CheckInOutHistory;
