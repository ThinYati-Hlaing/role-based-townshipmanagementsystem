import { useGetCashRemitListQuery } from "@/services/endpoints/cashcollection.api";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Pagination from "../Pagination/Pagination";
import { useGetUpdateStatusQuery } from "@/services/endpoints/auth.api";

const CasherRemittanceTable = ({
  isRegionId,
  employeeId,
  month,
  year,
}: {
  isRegionId: number;
  employeeId: number;
  month: number;
  year: number;
}) => {
  const [cashtype, setCashtype] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  const navigate = useNavigate();
  const { data: casherRemits, refetch } = useGetCashRemitListQuery(
    {
      page_no: currentPage,
      per_page: perPage,
      township_id: isRegionId,
      employee_id: employeeId ? employeeId : undefined,
      my_remittance: true,
      status: cashtype === "all" ? undefined : cashtype,
      month: month,
      year: year,
    },
    {
      refetchOnMountOrArgChange: true,
    }
  );

  const { data: updateStatus } = useGetUpdateStatusQuery({});

  useEffect(() => {
    refetch();
  }, [
    currentPage,
    perPage,
    cashtype,
    month,
    year,
    isRegionId,
    employeeId,
    refetch,
  ]);

  return (
    <>
      <div className="mx-3 flex flex-col gap-2 rounded-md bg-[#F5F5F5] p-2 shadow-md">
        {/* Header */}
        <div className="flex  items-center py-2">
          <div className="">
            <div className="flex w-full   items-center gap-2 flex-nowrap">
              <p className=" whitespace-nowrap min-w-max">Remittance Status:</p>
              <div className="w-full">
                <select
                  onChange={(e) => {
                    const selectedValue = (e.target as HTMLSelectElement).value;
                    setCashtype(selectedValue);
                  }}
                  value={cashtype}
                  name="cash-collection"
                  className="w-full cursor-pointer rounded-md border border-[#54C38A] px-4  py-2 focus:ring-0 focus:ring-[#54C38A] focus:outline-none"
                >
                  <option value="all">All</option>
                  <option value="draft">Pending</option>
                  <option value="confirm">Confirmed</option>
                  <option value="cancel">Cancel</option>
                </select>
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
                    <td className="border border-gray-300 p-3">
                      {(currentPage - 1) * perPage + index + 1}
                    </td>
                    <td className="relative border border-gray-300 p-3">
                      {updateStatus?.cash_remittance && (
                        <span className="absolute top-3 left-1 inline-block h-2 w-2 rounded-full bg-green-500"></span>
                      )}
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
                    <td className="flex justify-center items-center gap-2 border border-gray-300 p-3">
                      <span
                        className={`h-2 w-2 rounded-full justify-start ${
                          casherRemit?.state === "confirm"
                            ? "bg-green-500"
                            : casherRemit?.state === "draft"
                              ? "bg-yellow-500"
                              : "bg-red-600"
                        }`}
                      ></span>
                      {casherRemit?.state === "confirm" ? (
                        <span className="">Confirmed</span>
                      ) : casherRemit?.state === "draft" ? (
                        <span className="">Pending</span>
                      ) : (
                        <span className="">Cancelled</span>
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
          {(casherRemits?.total_page ?? 0) > 0 && (
            <Pagination
              currentPage={currentPage}
              totalPages={casherRemits?.total_page ?? 0}
              perPage={perPage}
              totalItems={casherRemits?.total_items ?? 0}
              onPageChange={(page) => setCurrentPage(page)}
              onPerPageChange={(perPage) => {
                setPerPage(perPage);
                setCurrentPage(1);
              }}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default CasherRemittanceTable;
