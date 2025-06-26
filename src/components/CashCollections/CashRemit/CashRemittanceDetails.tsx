import { Breadcrumb } from "@/pages";
import { Link, useParams } from "react-router-dom";
import backarrow from "../../../assets/images/icon/backarrow.svg";
import { useGetCashCollectionRemitDetailListQuery } from "@/services/endpoints/cashcollection.api";
import ArrowTopRightIcon from "../../../assets/images/icon/arrow-top-right.svg";
import { useState } from "react";
import CashReceiveDetailModal from "@/components/modal/CashReceiveDetailModal";
import useTranslation from "@/hooks/useTranslation";

type Attachment = {
  image_url: string;
};

const CashRemittanceDetails = () => {
  const { t } = useTranslation();
  const breadcrumbItems = [
    { label: "Work Items", path: "/work-item" },
    { label: t("Cash Collection"), path: "/cashcollection" },
    { label: "Cash Remittance", path: "/cashcollection" },
    { label: "Submitted", path: "/cashcollection" },
    { label: "Remittance Details", path: "" },
  ];

  const [viewDetail, setViewDetail] = useState(false);
  const [selectedCashReceiveId, setSelectedCashReceiveId] = useState<
    number | null
  >(null);

  const { cashremittanceId } = useParams();

  const { data: remittanceDetails } = useGetCashCollectionRemitDetailListQuery({
    id: cashremittanceId,
  }) ?? { data: undefined };

  return (
    <div>
      <Breadcrumb items={breadcrumbItems} />
      <div className="flex flex-col justify-between px-3 py-3">
        <div className="flex">
          <Link
            to={`/cashcollection?status=remitted`}
            className="flex space-x-3"
          >
            <img src={backarrow} className="w-[10px]" alt="arrow" />
            <span className="font-semibold">Remittance Details</span>
          </Link>
        </div>

        <div className="mt-6 flex w-full space-x-12">
          <div className="w-[150px]">
            <p className="font-[600]"> Detail Form</p>
          </div>

          <div className="flex w-full flex-col space-y-2">
            {remittanceDetails?.cash_receive_ids?.map((cashreceive, idx) => (
              <div className="flex w-full flex-col gap-2 rounded-md bg-[#FEF8E8] px-3 py-2 lg:w-3/6">
                <div
                  key={cashreceive?.id || idx}
                  className="flex items-center justify-between"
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
            <div className="flex w-full items-center justify-between gap-1 rounded-md bg-[#FBE9B8] px-3 py-2 lg:w-3/6">
              <span> Total Amount</span>
              <span>{remittanceDetails?.total_amount + "Ks"}</span>
            </div>

            <div className="w-full rounded-lg border border-[#54C38A] lg:w-3/6">
              <p className="p-3">Payment Method</p>
              <div className="w-full items-center justify-between gap-1 px-3">
                {remittanceDetails?.payment_receipts?.map((payment, index) => (
                  <div className="flex w-full items-center justify-between gap-1 px-3">
                    <div
                      key={index}
                      className="my-2 flex w-full items-center justify-between gap-2 space-y-2 rounded-full bg-[#F5F5F5] px-3"
                    >
                      <span>{payment?.payment_type?.name}</span>
                      <span>{payment?.amount} Ks</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 mb-4 flex gap-2">
              {(
                remittanceDetails?.attachments as Attachment[] | undefined
              )?.map((attachment, index) => (
                <img
                  key={index}
                  className="max-x-full h-auto min-h-[150px] w-24 max-w-xs min-w-[80px] space-x-2 rounded border border-gray-200 sm:w-32 md:w-40 lg:w-48 xl:w-56"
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
