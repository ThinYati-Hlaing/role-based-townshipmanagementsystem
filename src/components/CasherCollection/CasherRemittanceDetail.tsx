import { Link, useNavigate, useParams } from "react-router-dom";
import backarrow from "../../assets/images/icon/backarrow.svg";
import {
  useApproveCashRemittanceMutation,
  useGetCashCollectionRemitDetailListQuery,
} from "@/services/endpoints/cashcollection.api";
import ArrowTopRightIcon from "../../assets/images/icon/arrow-top-right.svg";
import { useState } from "react";
import CashReceiveDetailModal from "../modal/CashReceiveDetailModal";

type Attachment = {
  image_url: string;
};

const CasherRemittanceDetail = () => {
  const { casherremittanceId } = useParams();
  const [cancel, setCancel] = useState(false);
  const [remarks, setRemarks] = useState("");
  const [reasonSubmit, setReasonSubmit] = useState("");
  const [viewDetail, setViewDetail] = useState(false);
  const [selectedCashReceiveId, setSelectedCashReceiveId] = useState<
    number | null
  >(null);
  const navigate = useNavigate();

  const { data: remittanceDetails, refetch } =
    useGetCashCollectionRemitDetailListQuery({
      id: casherremittanceId,
    }) ?? { data: undefined };

  const [approveCashRemittance] = useApproveCashRemittanceMutation();

  const hanleCancelReason = () => {
    setCancel(true);
  };

  const handleCancelSubmit = async () => {
    setReasonSubmit(remarks);
    const data = {
      id: casherremittanceId,
      data: {
        status: "cancel",
        approval_reason: reasonSubmit,
      },
    };
    try {
      await approveCashRemittance(data).unwrap();
      await refetch();
      navigate("/cashercollection?status=remitted");
      setCancel(false);
    } catch (error) {
      console.error("Error approving cash remittance:", error);
    }
  };

  const handleApproveCashRemittance = async () => {
    if (remittanceDetails) {
      const data = {
        id: casherremittanceId,
        data: {
          status: "confirm",
          approval_reason: reasonSubmit,
        },
      };
      try {
        await approveCashRemittance(data).unwrap();
        await refetch();
        navigate("/cashercollection?status=remitted");
      } catch (error) {
        console.error("Error approving cash remittance:", error);
      }
    }
  };

  return (
    <div>
      <div className="flex flex-col justify-between px-3  py-3">
        <div className="flex">
          <Link
            to={`/cashercollection?status=remitted`}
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
                        setSelectedCashReceiveId(cashreceive.id);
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

            <div className=" lg:w-3/6 w-full border border-[#54C38A] rounded-md">
              <p className="p-3">Payment Method</p>
              <div className="w-full  justify-between items-center gap-1 px-3">
                {remittanceDetails?.payment_receipts?.map((payment, index) => (
                  <div className="w-full flex justify-between items-center gap-1 px-3">
                    <div
                      key={index}
                      className="w-full rounded-md bg-[#F5F5F5] flex justify-between items-center py-1 gap-2 px-3 my-2"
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
                  className="  w-full min-w-[100px] max-w-[200px] max-h-[150px] space-x-2 object-cover"
                  src={attachment?.image_url}
                  alt="image"
                />
              ))}
            </div>

            <div>
              {remittanceDetails?.state !== "confirm" &&
              remittanceDetails?.state !== "cancel" ? (
                <div className=" lg:w-3/6 w-full mt-1 flex space-x-2">
                  <button
                    onClick={hanleCancelReason}
                    className="w-full p-1 cursor-pointer rounded border border-(--color-danger) px-4 text-(--color-danger)"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleApproveCashRemittance}
                    className="w-full p-1 cursor-pointer rounded border border-(--color-green-300) px-4 text-(--color-green-300)"
                  >
                    Approve
                  </button>
                </div>
              ) : null}

              {cancel && (
                <div className="fixed inset-0 z-30 flex items-center justify-center bg-black opacity-60"></div>
              )}

              {cancel && (
                <div
                  className="fixed inset-0 z-40 flex items-center justify-center"
                  onClick={() => setCancel(false)}
                >
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg"
                  >
                    <p className="font-semibold mb-2">Cancel Reason</p>
                    <textarea
                      className="mt-1 w-full rounded border border-green-300 p-2"
                      rows={3}
                      value={remarks}
                      onChange={(e) => setRemarks(e.target.value)}
                      placeholder="Remarks*"
                    />
                    <div className="flex justify-end gap-2 mt-4">
                      <button
                        className="px-4 py-1 rounded border border-gray-400 text-gray-700"
                        onClick={() => setCancel(false)}
                      >
                        Close
                      </button>
                      <button
                        className="px-4 py-1 rounded border border-red-500 text-red-500 disabled:opacity-50"
                        onClick={handleCancelSubmit}
                        disabled={!remarks.trim()}
                      >
                        Submit
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {viewDetail &&
                casherremittanceId &&
                selectedCashReceiveId !== null && (
                  <CashReceiveDetailModal
                    onClose={() => setViewDetail(false)}
                    cashreceveId={selectedCashReceiveId}
                  />
                )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CasherRemittanceDetail;
