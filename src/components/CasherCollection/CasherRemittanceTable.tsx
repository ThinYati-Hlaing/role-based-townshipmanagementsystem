import { useGetCashRemitListQuery } from "@/services/endpoints/cashcollection.api";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const CasherRemittanceTable = ({
  isRegionId,
  employeeId,
}: {
  isRegionId: number;
  employeeId: number;
}) => {
  const [remitStatus, setRemitStatus] = useState<"pending" | "confirm" | "all">(
    "all"
  );

  const navigate = useNavigate();

  const handlePendingChange = () => {
    setRemitStatus(remitStatus === "pending" ? "all" : "pending");
  };

  const handleConfirmChange = () => {
    setRemitStatus(remitStatus === "confirm" ? "all" : "confirm");
  };

  console.log("remitStatus", remitStatus);
  const { data: casherRemits } = useGetCashRemitListQuery({
    township_id: isRegionId,
    employee_id: employeeId,
    my_remittance: true,
    status:
      remitStatus === "all"
        ? undefined
        : remitStatus === "confirm"
          ? "confirm"
          : undefined,
  });

  console.log("casherRemits", casherRemits);

  return (
    <>
      <div className="mx-3 flex flex-col gap-2 rounded-md bg-[#F5F5F5] p-2 shadow-md">
        {/* Header */}
        <div className="flex items-center justify-between py-2">
          <div>
            <div className="flex items-center gap-2">
              Remittance Status:
              <div className="flex items-center gap-2">
                <label className="inline-flex cursor-pointer items-center">
                  <input
                    type="checkbox"
                    className=""
                    checked={remitStatus === "pending"}
                    onChange={handlePendingChange}
                  />
                  <span>Pending</span>
                </label>

                <label className="inline-flex cursor-pointer items-center">
                  <input
                    type="checkbox"
                    checked={remitStatus === "confirm"}
                    onChange={handleConfirmChange}
                    className="mr-1"
                  />
                  <span>Confirmed</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300 bg-[#FFFFFF] shadow-lg">
            <thead>
              <tr className="bg-[#FBE9B8] text-left">
                <th className="border border-gray-300 p-3">No</th>
                <th className="border border-gray-300 p-3">Employee</th>
                <th className="border border-gray-300 p-3">Amount</th>
                <th className="border border-gray-300 p-3">Region</th>
                <th className="border border-gray-300 p-3">Date</th>
                <th className="border border-gray-300 p-3 text-center">
                  Status
                </th>
                <th className="border border-gray-300 p-3 text-center">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {casherRemits?.data && casherRemits?.data?.length > 0 ? (
                casherRemits?.data?.map((casherRemit, index) => (
                  <tr
                    key={index}
                    className="hover:bg-(--sidebar-primary-foreground)"
                  >
                    <td className="border border-gray-300 p-3">{index + 1}</td>
                    <td className="border border-gray-300 p-3">
                      {casherRemit?.name}
                      <div className="text-gray-500">
                        {/* {casherRemit?.customer?.type} */}
                      </div>
                    </td>
                    <td className="border border-gray-300 p-3">
                      {casherRemit?.total_amount}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {casherRemit?.township_id?.name}
                    </td>

                    <td className="border border-gray-300 p-3">
                      {casherRemit?.date}
                    </td>
                    <td className="flex items-center gap-2 border border-gray-300 p-3">
                      <span
                      // className={`h-2 w-2 rounded-full ${
                      //   pendingreq?.approval_status === "approved"
                      //     ? "bg-green-500"
                      //     : pendingreq?.approval_status === "pending"
                      //       ? "bg-orange-400"
                      //       : "bg-red-600"
                      // }`}
                      ></span>
                      {remitStatus === "pending" ? (
                        <span className="text-orange-400">Pending</span>
                      ) : (
                        <span className="text-green-500">Confirmed</span>
                      )}
                    </td>

                    <td className="border border-gray-300 text-center">
                      <div
                        onClick={() =>
                          navigate(
                            `/cashercollection/casherremittancedetails/${casherRemit?.id}`
                          )
                        }
                        className="cursor-pointer text-(--color-info) underline"
                      >
                        Detail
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
        </div>
      </div>
    </>
  );
};

export default CasherRemittanceTable;
