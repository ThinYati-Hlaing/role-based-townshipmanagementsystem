import { useEffect, useState } from "react";
import search from "../../../assets/images/icon/SearchIcon.svg";
import editIcon from "../../../assets/images/icon/edit.svg";
import infoIcon from "../../../assets/images/icon/info.svg";
import deleteIcon from "../../../assets/images/icon/delete.svg";
import { useNavigate } from "react-router-dom";
import { useTownshipStore } from "@/store/useTownshipStore";
import { useGetCashRemitListQuery } from "@/services/endpoints/cashcollection.api";
import { skipToken } from "@reduxjs/toolkit/query";

const mockData = Array(10).fill({
  totalAmount: "50,000,000 Ks",
  date: "20.12.2025",
  paymentType: "KBZ Pay, Wave Pay, AYA Pay",
});
const CashRemittanceTable = () => {
  const [status, setStatus] = useState("Submitted");
  const [searchText, setSearchText] = useState("");
  const [date, setDate] = useState<string>("");
  const navigate = useNavigate();

  const { checkInOuttownshipId } = useTownshipStore();

  const queryParams =
    checkInOuttownshipId == null
      ? skipToken
      : status === "Confirmed"
        ? {
            township_id: checkInOuttownshipId,
            my_remittance: true,
            status: "confirm",
          }
        : {
            township_id: checkInOuttownshipId,
            my_remittance: true,
          };

  const { data: cashRemits, refetch } = useGetCashRemitListQuery(queryParams);

  console.log("cashRemit", cashRemits);

  const searchTerm = searchText.toLowerCase();

  const filteredData = mockData.filter((_, idx) =>
    idx.toString().includes(searchTerm)
  );

  useEffect(() => {
    refetch();
  }, []);

  return (
    <div className="flex w-full flex-col ">
      <div className="mx-2 bg-[#F5F5F5] rounded-md">
        <div className="bg-yellow-50 px-3 mb-3">
          <div className="flex justify-between items-center gap-4 py-2 mb-2">
            <div className="flex justify-center items-center space-x-2">
              <button
                className={`border-2 ${status === "Submitted" ? "border-green-200 text-black font-bold" : "border-gray-200 text-gray-100"} shadow-b-md rounded-md bg-(--color-neutral-5) px-3 py-1 shadow-md shadow-neutral-400`}
                onClick={() => setStatus("Submitted")}
              >
                Submitted
              </button>
              <button
                className={`border-2 ${status === "Confirmed" ? "border-green-200 text-black font-bold" : "border-gray-200 text-gray-100"} shadow-b-md rounded-md bg-(--color-neutral-5) px-3 py-1 shadow-md shadow-neutral-400`}
                onClick={() => setStatus("Confirmed")}
              >
                Confirm Receipt
              </button>
            </div>

            <div className="flex space-x-2">
              <div>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  name="date"
                  id="date"
                  placeholder="Start Date(Optional)"
                  className="focus:shadow-outline w-full rounded-lg border border-green-400 px-3 py-2 leading-tight text-gray-700 focus:outline-none cursor-pi"
                />
              </div>

              <div className="mr-2 flex items-center rounded-md border-2 border-[#DDA718] bg-white">
                <img src={search} alt="Search" className="ml-3 h-4 w-4" />

                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Search"
                  className="w-48 border-gray-300 px-2 py-1.5 text-sm focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center">
          {/* Top Filter Controls */}

          {/* Table */}
          {status === "Submitted" && (
            <div className="overflow-x-auto mx-3 border border-gray-200 bg-[#FFFFFF] shadow-lg rounded-md">
              <table className="w-full border-collapse ">
                <thead>
                  <tr className="bg-[#FBE9B8] text-left">
                    <th className="border border-gray-300 p-3">No.</th>
                    <th className="border border-gray-300 p-3">Total Amount</th>
                    <th className="border border-gray-300 p-3">Date</th>
                    <th className="border border-gray-300 p-3">Payment Type</th>
                    <th className="border border-gray-300 p-3 text-center">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {cashRemits?.data?.map((cashRemit, index) => (
                    <tr key={index}>
                      <td className="border border-gray-300 p-3">
                        {index + 1}
                      </td>
                      <td className="border border-gray-300 p-3">
                        {cashRemit?.total_amount}
                      </td>
                      <td className="border border-gray-300 p-3">
                        {cashRemit?.date}
                      </td>
                      <td className="border border-gray-300 p-3">
                        {/* {item.paymentType} */}
                      </td>
                      <td className="border border-gray-300 text-center">
                        <div className="flex items-center justify-center space-x-2">
                          <img
                            src={editIcon}
                            alt="edit"
                            onClick={() =>
                              navigate(
                                `/work-item/cashremittance?status=remitted&id=${cashRemit?.id}`
                              )
                            }
                            className="cursor-pointer"
                          />
                          <img
                            onClick={() =>
                              navigate(
                                `/work-item/cashremittancedetails/${cashRemit?.id}?status=remitted`
                              )
                            }
                            src={infoIcon}
                            alt="info"
                            className="cursor-pointer"
                          />
                          <img
                            src={deleteIcon}
                            alt="delete"
                            className="cursor-pointer"
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredData.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-4 text-center text-gray-400">
                        No records found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
          {status === "Confirmed" && (
            <div className="overflow-x-auto mx-3 border border-gray-200 bg-[#FFFFFF] shadow-lg rounded-md">
              <table className="w-full border-collapse ">
                <thead>
                  <tr className="bg-[#FBE9B8] text-left">
                    <th className="border border-gray-300 p-3">No.</th>
                    <th className="border border-gray-300 p-3">Total Amount</th>
                    <th className="border border-gray-300 p-3">Date</th>
                    <th className="border border-gray-300 p-3">Payment Type</th>
                    <th className="border border-gray-300 p-3 text-center">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {cashRemits?.data?.map((cashRemit, index) => (
                    <tr key={index}>
                      <td className="border border-gray-300 p-3">
                        {index + 1}
                      </td>
                      <td className="border border-gray-300 p-3">
                        {cashRemit?.total_amount}
                      </td>
                      <td className="border border-gray-300 p-3">
                        {cashRemit?.date}
                      </td>
                      <td className="border border-gray-300 p-3">
                        {/* {item.paymentType} */}
                      </td>
                      <td className="border border-gray-300 text-center">
                        <div className="flex items-center justify-center space-x-2">
                          <img
                            src={infoIcon}
                            alt="info"
                            className="cursor-pointer"
                            onClick={() =>
                              navigate(
                                `/work-item/cashremittancedetails/${cashRemit?.id}?status=remitted`
                              )
                            }
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                  {cashRemits?.data?.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-4 text-center text-gray-400">
                        No records founds
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CashRemittanceTable;
