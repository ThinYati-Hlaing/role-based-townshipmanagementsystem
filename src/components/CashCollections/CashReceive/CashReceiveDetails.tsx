import { Breadcrumb } from "@/pages";
import { Link, useParams } from "react-router-dom";
import backarrow from "../../../assets/images/icon/backarrow.svg";
import { useGetCashCollectionReceiveDetailListQuery } from "@/services/endpoints/cashcollection.api";

const CashReceiveDetails = () => {
  const breadcrumbItems = [
    { label: "Work Items", path: "/work-item" },
    { label: "Cash Collection", path: "/cashcollection" },
    { label: "Cash Received", path: "" },
  ];
  const { cashreceiveId } = useParams();
  console.log(cashreceiveId, "cashreceiveId");

  const { data: cashReceiveDetail } =
    useGetCashCollectionReceiveDetailListQuery({
      id: cashreceiveId,
    });

  console.log("cashReceiveDetail", cashReceiveDetail);

  return (
    <div>
      <Breadcrumb items={breadcrumbItems} />
      <div className="flex flex-col justify-between px-3  py-3">
        <div className="flex">
          <Link to={`/cashcollection`} className="flex space-x-3">
            <img src={backarrow} className="w-[10px]" alt="arrow" />
            <span className="font-semibold">Cash Received Detail</span>
          </Link>
        </div>

        <div className="mt-4 flex">
          <div className="w-[100px] ">
            <p className="font-[600]"> Detail Form</p>
          </div>
          <div className="flex flex-col px-4 ml-16">
            <div className="mt-4">
              <div className="space-y-1">
                <div className="flex space-x-12">
                  <p className="font-semibold">Customer</p>
                  <p className="text-gray-700">
                    {"- " + " Fix the car for the client as fast as possible"}
                  </p>
                </div>

                <div className="flex space-x-22">
                  <p className="font-semibold">Date</p>
                  <p className="text-gray-700">
                    {"- " + new Date().toLocaleDateString()}
                  </p>
                </div>
                <div className="flex space-x-15">
                  <p className="font-semibold">Amount</p>
                  <p className="text-gray-700">{"- " + " 50,000,000 Ks"}</p>
                </div>

                <div className="flex space-x-16">
                  <p className="font-semibold">Remark</p>
                  <p className="text-gray-700">
                    {"- " + " Cash 20,000,000 Ks, KPay 30,000,000 Ks"}
                  </p>
                </div>

                <div className="flex space-x-4">
                  <img src="" alt="" />
                  <img src="" alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CashReceiveDetails;
