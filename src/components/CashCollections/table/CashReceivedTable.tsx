import edit from "../../../assets/images/icon/pencil.svg";
import info from "../../../assets/images/icon/info.svg";
import deleteIcon from "../../../assets/images/icon/delete.svg";
import { useNavigate } from "react-router-dom";
import {
  useDeleteCashReceiveMutation,
  useGetCashReceiveListQuery,
} from "@/services/endpoints/cashcollection.api";
import { useTownshipStore } from "@/store/useTownshipStore";
import { useGetProfileQuery } from "@/services/endpoints/auth.api";
import { useEffect, useState } from "react";
import { skipToken } from "@reduxjs/toolkit/query";
import DeleteCashReceiveModal from "@/components/modal/DeleteCashReceiveModal";
import Pagination from "@/components/Pagination/Pagination";

const CashReceivedTable = () => {
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  const { checkInOuttownshipId } = useTownshipStore();
  const { data: userProfile } = useGetProfileQuery({});

  console.log("userProfile", userProfile);

  const { data: cashReceives, refetch } = useGetCashReceiveListQuery(
    checkInOuttownshipId
      ? {
          page_no: currentPage,
          per_page: perPage,
          township_id: checkInOuttownshipId,
          status: "to_remit",
        }
      : skipToken
  );

  console.log("cashReceives", cashReceives?.total_page);

  const [deleteCashReceive] = useDeleteCashReceiveMutation();

  const handleDelete = async () => {
    if (selectedId) {
      await deleteCashReceive({ id: selectedId }).unwrap();
      refetch();
      setModalOpen(false);
      setSelectedId(null);
    }
  };
  useEffect(() => {
    refetch();
  }, []);

  return (
    <>
      <div className="overflow-x-auto px-3">
        {modalOpen && (
          <div className="fixed inset-0 z-30 flex items-center justify-between bg-black opacity-60"></div>
        )}

        <table className="w-full border-collapse border border-gray-300 bg-[#FFFFFF] shadow-lg">
          <thead>
            <tr className="bg-[#FBE9B8] text-left">
              <th className="border border-gray-300 p-3">No</th>
              <th className="border border-gray-300 p-3">Customer</th>
              <th className="border border-gray-300 p-3">Total Amount</th>
              <th className="border border-gray-300 p-3">Date</th>
              <th className="border border-gray-300 p-3">Remark</th>
              <th className="border border-gray-300 p-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {cashReceives?.data?.map((cashReceive, index) => (
              <tr
                key={index}
                className="hover:bg-(--sidebar-primary-foreground)"
              >
                <td className="border border-gray-300 p-3">
                  {(currentPage - 1) * perPage + index + 1}
                </td>
                <td className="border border-gray-300 p-3">
                  {cashReceive?.customer_id?.name}
                  <div className="text-gray-500">
                    {cashReceive?.customer_id?.type_id?.name}
                  </div>
                </td>
                <td className="border border-gray-300 p-3">
                  {cashReceive?.amount}
                </td>
                <td className="border border-gray-300 p-3">
                  {cashReceive?.date}
                </td>
                <td className="border border-gray-300 p-3">
                  {cashReceive?.remark}
                </td>
                <td className="border border-gray-300 justify-center items-center text-center">
                  <button
                    onClick={() =>
                      navigate(
                        `/work-item/cashreceive?status=receive&id=${cashReceive?.id}`
                      )
                    }
                    className="mx-2 cursor-pointer justify-center items-center"
                  >
                    <img src={edit} alt="Edit" />
                  </button>
                  <button
                    onClick={() =>
                      navigate(
                        `/work-item/cashreceivedetails/${cashReceive?.id}?status=receive`
                      )
                    }
                    className="cursor-pointer items-center"
                  >
                    <img src={info} alt="Info" />
                  </button>
                  <button
                    className="mx-2 cursor-pointer items-center"
                    onClick={() => {
                      setSelectedId(cashReceive?.id);
                      setModalOpen(true);
                    }}
                  >
                    <img src={deleteIcon} alt="Delete" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {/* {cashReceives.total_page > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={cashReceives.total_page}
          perPage={perPage}
          totalItems={cashReceives.total_items}
          onPageChange={(page) => setCurrentPage(page)}
          onPerPageChange={(perPage) => {
            setPerPage(perPage);
            setCurrentPage(1);
          }}
        />
      )}
 */}
        {modalOpen && (
          <DeleteCashReceiveModal
            onClose={() => {
              setModalOpen(false);
              setSelectedId(null);
            }}
            handledelete={handleDelete}
          />
        )}
      </div>
      {(cashReceives?.total_page ?? 0) > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={cashReceives?.total_page ?? 0}
          perPage={perPage}
          totalItems={cashReceives?.total_items ?? 0}
          onPageChange={(page) => setCurrentPage(page)}
          onPerPageChange={(perPage) => {
            setPerPage(perPage);
            setCurrentPage(1);
          }}
        />
      )}
    </>
  );
};

export default CashReceivedTable;
