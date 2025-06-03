import { Breadcrumb } from "@/pages";
import { Link, useParams } from "react-router-dom";
import backarrow from "../../../assets/images/icon/backarrow.svg";
import { useGetCashCollectionRemitDetailListQuery } from "@/services/endpoints/cashcollection.api";
import ArrowTopRightIcon from "../../../assets/images/icon/arrow-top-right.svg";
import { useState } from "react";
import CashReceiveDetailModal from "@/components/modal/CashReceiveDetailModal";

type Attachment = {
  image_url: string;
};

const CashRemittanceDetails = () => {
  const breadcrumbItems = [
    { label: "Work Items", path: "/work-item" },
    { label: "Cash Collection", path: "/cashcollection" },
    { label: "Cash Remittance", path: "/cashcollection" },
    { label: "Submitted", path: "/cashcollection" },
    { label: "Remittance Details", path: "" },
  ];

  const [viewDetail, setViewDetail] = useState(false);
  const [selectedCashReceiveId, setSelectedCashReceiveId] = useState<
    number | null
  >(null);

  const { cashremittanceId } = useParams();

  console.log("cashremittanceId", cashremittanceId);

  const { data: remittanceDetails } = useGetCashCollectionRemitDetailListQuery({
    id: cashremittanceId,
  }) ?? { data: undefined };

  console.log("remittanceDetails", remittanceDetails);

  return (
    <div>
      <Breadcrumb items={breadcrumbItems} />
      <div className="flex flex-col justify-between px-3  py-3">
        <div className="flex">
          <Link
            to={`/cashcollection?status=remitted`}
            className="flex space-x-3"
          >
            <img src={backarrow} className="w-[10px]" alt="arrow" />
            <span className="font-semibold">Remittance Details</span>
          </Link>
        </div>

        <div className="mt-6 w-full flex space-x-12">
          <div className="w-[150px] ">
            <p className="font-[600]"> Detail Form</p>
          </div>

          <div className="flex flex-col w-full space-y-2">
            {remittanceDetails?.cash_receive_ids?.map((cashreceive, idx) => (
              <div className="lg:w-3/6 w-full flex flex-col gap-2 px-3 rounded-md bg-[#FEF8E8] py-2">
                <div
                  key={cashreceive?.id || idx}
                  className="flex justify-between items-center"
                >
                  <span>
                    {cashreceive?.customer_id?.name}
                    {cashreceive?.customer_id?.type_id?.name && (
                      <> ({cashreceive.customer_id.type_id.name})</>
                    )}
                  </span>
                  <div className="flex items-center gap-3">
                    <span>{cashreceive?.amount} Ks</span>
                    <img
                      className="h-4 w-4 cursor-pointer"
                      src={ArrowTopRightIcon}
                      alt=""
                      onClick={() => {
                        setSelectedCashReceiveId(cashreceive?.id);
                        setViewDetail(true);
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
            <div className="lg:w-3/6 w-full flex   justify-between items-center gap-1 px-3 rounded-md bg-[#FBE9B8] py-2">
              <span> Total Amount</span>
              <span>{remittanceDetails?.total_amount + "Ks"}</span>
            </div>

            <div className=" lg:w-3/6 w-full border border-[#54C38A] rounded-lg">
              <p className="p-3">Payment Method</p>
              <div className="w-full  justify-between items-center gap-1 px-3">
                {remittanceDetails?.payment_receipts?.map((payment, index) => (
                  <div className="w-full flex  justify-between items-center gap-1 px-3">
                    <div
                      key={index}
                      className="w-full rounded-full bg-[#F5F5F5] flex justify-between items-center gap-2 space-y-2 px-3 my-2"
                    >
                      <span>{payment?.payment_type?.name}</span>
                      <span>{payment?.amount} Ks</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 mb-4 flex  gap-2">
              {(
                remittanceDetails?.attachments as Attachment[] | undefined
              )?.map((attachment, index) => (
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

      {viewDetail && selectedCashReceiveId !== null && (
        <CashReceiveDetailModal
          cashreceveId={selectedCashReceiveId}
          onClose={() => setViewDetail(false)}
        />
      )}
    </div>
  );
};

export default CashRemittanceDetails;
