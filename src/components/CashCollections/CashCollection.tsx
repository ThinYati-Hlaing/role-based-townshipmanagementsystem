import { useNavigate, useSearchParams } from "react-router-dom";
import CashReceivedTable from "./table/CashReceivedTable";
import CashRemittanceTable from "./table/CashRemittanceTable";
import { useEffect, useState } from "react";

const CashCollection = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const urlStatus = searchParams.get("status");
  const [cashtype, setCashtype] = useState<string>(
    urlStatus === "remitted" ? "cashremitted" : "cashreceive"
  );

  useEffect(() => {
    if (urlStatus === "remitted") {
      setCashtype("cashremitted");
    } else {
      setCashtype("cashreceive");
    }
    if (!urlStatus) {
      navigate("/cashcollection?status=receive", { replace: true });
    }
  }, [urlStatus, navigate]);

  return (
    <div className="flex flex-col justify-center">
      {/* Header */}
      <div className="flex justify-between p-2">
        <div className="flex items-center">
          <select
            onChange={(e) => {
              const selectedValue = (e.target as HTMLSelectElement).value;
              setCashtype(selectedValue);
              navigate(
                `/cashcollection?status=${selectedValue === "cashreceive" ? "receive" : "remitted"}`
              );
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
            onClick={() => {
              if (cashtype === "cashreceive") {
                navigate("/work-item/cashreceive?status=receive");
              } else if (cashtype === "cashremitted") {
                navigate("/work-item/cashremittance?status=remitted");
              }
            }}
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
