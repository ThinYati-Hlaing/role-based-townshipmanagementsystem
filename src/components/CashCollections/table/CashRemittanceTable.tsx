import { useEffect, useState } from "react";
import editIcon from "../../../assets/images/icon/edit.svg";
import infoIcon from "../../../assets/images/icon/info.svg";
import deleteIcon from "../../../assets/images/icon/delete.svg";
import { useNavigate } from "react-router-dom";
import { useTownshipStore } from "@/store/useTownshipStore";
import {
  useDeleteCashRemitMutation,
  useGetCashRemitListQuery,
} from "@/services/endpoints/cashcollection.api";
import { skipToken } from "@reduxjs/toolkit/query";
import DeleteCashRemitModal from "@/components/modal/DeleteCashRemitModal";
import Pagination from "@/components/Pagination/Pagination";

const mockData = Array(10).fill({
  totalAmount: "50,000,000 Ks",
  date: "20.12.2025",
  paymentType: "KBZ Pay, Wave Pay, AYA Pay",
});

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

const CashRemittanceTable = () => {
  const [status, setStatus] = useState("Submitted");
  const [searchText] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  const currentDate = new Date();

  const [year, setYear] = useState(currentDate.getFullYear());
  const [month, setMonth] = useState(currentDate.getMonth() + 1); // Months are zero-based in JavaScript

  const navigate = useNavigate();

  const { checkInOuttownshipId } = useTownshipStore();

  const queryParams =
    checkInOuttownshipId == null
      ? skipToken
      : status === "Confirmed"
        ? {
            page_no: currentPage,
            per_page: perPage,
            township_id: checkInOuttownshipId,
            my_remittance: true,
            status: "confirm",
            year: year,
            month: month,
          }
        : {
            page_no: currentPage,
            per_page: perPage,
            township_id: checkInOuttownshipId,
            my_remittance: true,
            status: "draft",
            year: year,
            month: month,
          };

  const { data: cashRemits, refetch } = useGetCashRemitListQuery(queryParams);

  const [deleteCashRemit] = useDeleteCashRemitMutation();

  const searchTerm = searchText.toLowerCase();

  const filteredData = mockData.filter((_, idx) =>
    idx.toString().includes(searchTerm)
  );

  const handleDelete = async () => {
    if (selectedId) {
      await deleteCashRemit({ id: selectedId }).unwrap();
      refetch();
      setModalOpen(false);
      setSelectedId(null);
    }
  };
  useEffect(() => {
    refetch();
  }, []);

  return (
    <div className="flex w-full flex-col ">
      {modalOpen && (
        <div className="fixed inset-0 z-30 flex items-center justify-between bg-black opacity-60"></div>
      )}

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
                <select
                  name="year"
                  id=" year"
                  onChange={(e) => setYear(Number(e.target.value))}
                  value={year}
                  className="mr-2 rounded-md border border-green-300 px-4 py-1 focus:outline-none focus:ring-0 focus:ring-green-300"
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
                  className="mr-2 rounded-md border border-green-300 px-4 py-1 focus:outline-none focus:ring-0 focus:ring-green-300"
                >
                  {months.map((month, index) => (
                    <option key={index} value={index + 1}>
                      {month}
                    </option>
                  ))}
                </select>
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
                        {(currentPage - 1) * perPage + index + 1}
                      </td>
                      <td className="relative border border-gray-300 p-3">
                        {cashRemit?.has_cash_remittance_update === true && (
                          <span className="absolute left-1.5 h-2 w-2 rounded-full bg-green-500"></span>
                        )}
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
                          {cashRemit?.state !== "confirm" && (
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
                          )}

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
                          {cashRemit?.state !== "confirm" && (
                            <img
                              onClick={() => {
                                setSelectedId(cashRemit?.id);
                                setModalOpen(true);
                              }}
                              src={deleteIcon}
                              alt="delete"
                              className="cursor-pointer"
                            />
                          )}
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
                        {(currentPage - 1) * perPage + index + 1}
                      </td>
                      <td className="relative border border-gray-300 p-3">
                        {cashRemit?.has_cash_remittance_update === true && (
                          <span className="absolute left-1.5 h-2 w-2 rounded-full bg-green-500"></span>
                        )}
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
      {(cashRemits?.total_page ?? 0) > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={cashRemits?.total_page ?? 0}
          perPage={perPage}
          totalItems={cashRemits?.total_items ?? 0}
          onPageChange={(page) => setCurrentPage(page)}
          onPerPageChange={(perPage) => {
            setPerPage(perPage);
            setCurrentPage(1);
          }}
        />
      )}
      {modalOpen && (
        <DeleteCashRemitModal
          onClose={() => {
            setModalOpen(false);
            setSelectedId(null);
          }}
          handledelete={handleDelete}
        />
      )}
    </div>
  );
};

export default CashRemittanceTable;
