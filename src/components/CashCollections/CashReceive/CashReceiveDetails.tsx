import { Breadcrumb } from "@/pages";
import { Link, useParams } from "react-router-dom";
import backarrow from "../../../assets/images/icon/backarrow.svg";
import { useGetCashCollectionReceiveDetailListQuery } from "@/services/endpoints/cashcollection.api";
import { useEffect } from "react";

type Attachment = {
  image_url: string;
};

type CashReceiveDetail = {
  customer_id: {
    name: string;
  };
  name?: string;
  receive_date?: string;
  amount?: number;
  remark?: string;
  attachments?: Attachment[];
};

const CashReceiveDetails = () => {
  const breadcrumbItems = [
    { label: "Work Items", path: "/work-item" },
    { label: "Cash Collection", path: "/cashcollection" },
    { label: "Cash Received", path: "" },
  ];
  const { cashreceiveId } = useParams();
  console.log(cashreceiveId, "cashreceiveId");

  const { data: cashReceiveDetail, refetch } =
    useGetCashCollectionReceiveDetailListQuery({
      id: cashreceiveId,
    }) as { data: CashReceiveDetail; refetch: () => void };

  useEffect(() => {
    refetch();
  }, []);

  console.log("cashReceiveDetail", cashReceiveDetail);

  return (
    <div>
      <Breadcrumb items={breadcrumbItems} />
      <div className="flex flex-col justify-between px-3  py-3">
        <div className="flex">
          <Link
            to={`/cashcollection?status=receive`}
            className="flex space-x-3"
          >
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
                    {"- " + cashReceiveDetail?.customer_id?.name}
                  </p>
                </div>

                <div className="flex space-x-22">
                  <p className="font-semibold">Date</p>
                  <p className="text-gray-700">
                    {"- " +
                      (cashReceiveDetail?.receive_date
                        ? cashReceiveDetail.receive_date.replace(/\//g, ".")
                        : "")}
                  </p>
                </div>
                <div className="flex space-x-15">
                  <p className="font-semibold">Amount</p>
                  <p className="text-gray-700">
                    {"- " + cashReceiveDetail?.amount + "Ks"}
                  </p>
                </div>

                <div className="flex space-x-16">
                  <p className="font-semibold">Remark</p>
                  <p className="text-gray-700">
                    {"- " + cashReceiveDetail?.remark}
                  </p>
                </div>
                <div className="mt-4 mb-4 flex  gap-2">
                  {cashReceiveDetail?.attachments?.map((attachment, index) => (
                    <img
                      key={index}
                      className=" w-24 sm:w-32 md:w-40 lg:w-48 xl:w-56 
      min-w-[80px] max-x-full h-auto  max-w-xs min-h-[150px] border border-gray-200 space-x-2 rounded"
                      src={attachment?.image_url}
                      alt="image"
                    />
                  ))}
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
