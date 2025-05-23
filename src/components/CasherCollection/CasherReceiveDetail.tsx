import { Link, useParams } from "react-router-dom";
import backarrow from "../../assets/images/icon/backarrow.svg";
import { useGetCashCollectionReceiveDetailListQuery } from "@/services/endpoints/cashcollection.api";
import { useEffect } from "react";

type Attachment = {
  image_url: string;
};

type CashReceiveDetail = {
  customer_id: {
    name: string;
    type_id: {
      name: string;
    };
  };
  name?: string;
  township_id: {
    name: string;
  };
  receive_date?: string;
  amount?: number;
  remark?: string;
  attachments?: Attachment[];
};

const CasherReceiveDetail = () => {
  const { casherreceiveId } = useParams();

  const { data: casherReceiveDetails, refetch } =
    useGetCashCollectionReceiveDetailListQuery({
      id: casherreceiveId,
    }) as { data: CashReceiveDetail; refetch: () => void };

  console.log("casherReceiveDetail", casherReceiveDetails);

  useEffect(() => {
    refetch();
  }, []);

  return (
    <div className="flex flex-col justify-between px-3  py-3">
      <div className="flex">
        <Link to={`/cashercollection`} className="flex space-x-3">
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
              <div className="flex space-x-16">
                <p className="font-semibold">Region</p>
                <p className="text-gray-700">
                  {"- " + casherReceiveDetails?.township_id?.name}
                </p>
              </div>

              <div className="flex space-x-11">
                <p className="font-semibold">Employee</p>
                <p className="text-gray-700">
                  {"- " + casherReceiveDetails?.name}
                </p>
              </div>
              <div className="flex space-x-11">
                <p className="font-semibold">Customer</p>
                <p className="text-gray-700 ">
                  {"- " + casherReceiveDetails?.customer_id?.name}
                  <span className="text-sm text-gray-500 ml-2">
                    {"(" +
                      casherReceiveDetails?.customer_id?.type_id?.name +
                      ")"}
                  </span>
                </p>
              </div>

              <div className="flex space-x-21">
                <p className="font-semibold">Date</p>
                <p className="text-gray-700">
                  {"- " + casherReceiveDetails?.receive_date}
                </p>
              </div>

              <div className="flex space-x-15">
                <p className="font-semibold">Amount</p>
                <p className="text-gray-700">
                  {"- " +
                    (casherReceiveDetails?.amount
                      ? casherReceiveDetails.amount.toLocaleString()
                      : "0") +
                    " Ks"}
                </p>
              </div>

              <div className="flex space-x-15">
                <p className="font-semibold">Remark</p>
                <p className="text-gray-700">
                  {"- " + casherReceiveDetails?.remark}
                </p>
              </div>

              <div className="mt-4 mb-4 flex  gap-2">
                {casherReceiveDetails?.attachments?.map((attachment, index) => (
                  <img
                    key={index}
                    className="  w-full min-w-[100px] max-w-[200px] border border-gray-200 max-h-[150px] space-x-2  object-cover"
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
  );
};

export default CasherReceiveDetail;
