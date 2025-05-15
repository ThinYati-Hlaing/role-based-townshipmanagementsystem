import edit from "../../../assets/images/icon/pencil.svg";
import info from "../../../assets/images/icon/info.svg";
import deleteIcon from "../../../assets/images/icon/delete.svg";
import { useNavigate } from "react-router-dom";
import { useGetCashReceiveListQuery } from "@/services/endpoints/cashcollection.api";
import { useTownshipStore } from "@/store/useTownshipStore";
import { useGetProfileQuery } from "@/services/endpoints/auth.api";
import { useState } from "react";

const CashReceivedTable = () => {
  const navigate = useNavigate();

  const { checkInOuttownshipId } = useTownshipStore();
  const { data: userProfile } = useGetProfileQuery({});
  const [customerId, setCustomerId] = useState<number | null>(null);

  console.log("userProfile", userProfile);

  const { data: cashReceives } = useGetCashReceiveListQuery({
    township_id: checkInOuttownshipId,
    status: "to_remit",
  });
  console.log("cashReceive", cashReceives);

  const handleCashReceiveDetail = (id: number) => {
    setCustomerId(id);
    navigate(`/work-item/cashreceive/${customerId}?status=receive`);
  };
  return (
    <div className="overflow-x-auto px-3">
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
            <tr key={index} className="hover:bg-(--sidebar-primary-foreground)">
              <td className="border border-gray-300 p-3">{index + 1}</td>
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
                  onClick={() => handleCashReceiveDetail(cashReceive?.id)}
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
                <button className="mx-2 cursor-pointer items-center">
                  <img src={deleteIcon} alt="Delete" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CashReceivedTable;
