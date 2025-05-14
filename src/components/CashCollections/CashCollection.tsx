import { useNavigate } from "react-router-dom";
import { useGetCashReceiveListQuery } from "@/services/endpoints/cashcollection.api";
import { useTownshipStore } from "@/store/useTownshipStore";
import CashReceivedTable from "./table/CashReceivedTable";
import CashRemittanceTable from "./table/CashRemittanceTable";
import { useState } from "react";

const CashCollection = () => {
  const navigate = useNavigate();
  const [cashtype, setCashtype] = useState<string>("cashreceive");
  console.log("cashtype", cashtype);
  const { checkInOuttownshipId } = useTownshipStore();

  // const { data: customersReceive } = useGetCashReceiveListQuery({
  //   params: {
  //     township_id: checkInOuttownshipId,
  //   },
  // });
  // console.log("customersReceive", customersReceive);

  return (
    <div className="flex flex-col justify-center">
      {/* Header */}
      <div className="flex justify-between p-2">
        <div className="flex items-center">
          <select
            onChange={(e) => {
              const selectedValue = (e.target as HTMLSelectElement).value;
              setCashtype(selectedValue);
            }}
            value={cashtype}
            name="cash-collection"
            className="w-[250px] cursor-pointer rounded-md border border-[#54C38A] px-4  py-2 focus:ring-0 focus:ring-[#54C38A] focus:outline-none"
          >
            <option value="cashreceive">Cash Receive</option>
            <option value="cashremitted">Cash Remitted</option>
          </select>
        </div>
        <div className="px-2">
          <button
            // onClick={() => navigate("/work-item/cashreceive")}
            onClick={() => navigate("/work-item/cashremittance")}
            className="cursor-pointer rounded-md border border-[#54C38A] bg-[#00A651] px-4 py-2 text-white"
          >
            Create
          </button>
        </div>
      </div>

      {/* Table */}
      {cashtype === "cashreceive" && <CashReceivedTable />}
      {cashtype === "cashremitted" && <CashRemittanceTable />}
    </div>
  );
};

export default CashCollection;
