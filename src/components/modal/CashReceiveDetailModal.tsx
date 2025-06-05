import { useGetCashCollectionReceiveDetailListQuery } from "@/services/endpoints/cashcollection.api";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";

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

const CashReceiveDetailModal = ({
  onClose,
  cashreceveId,
}: {
  onClose: () => void;
  cashreceveId: number;
}) => {
  const modalRef = useRef<HTMLDivElement>(null);

  const { data: casherReceiveDetails, refetch } =
    useGetCashCollectionReceiveDetailListQuery({
      id: cashreceveId,
    }) as { data: CashReceiveDetail; refetch: () => void };

  useEffect(() => {
    refetch();
  });

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  return (
    <>
      <div className="">
        <div className="fixed inset-0 z-30 bg-black opacity-50"></div>
        <div className="fixed inset-0 z-40 flex items-center justify-center">
          <div
            ref={modalRef}
            className="min-h-[350px] h-auto w-[550px] space-y-2 rounded-lg bg-white px-4 py-0 shadow-lg"
          >
            <div className="mt-3 mb-2 flex items-center justify-between">
              <p className="w-full max-w-[500px]   break-words whitespace-pre-line text-lg font-semibold">
                {/* {casherReceiveDetails?.title} */}
                Receive Detail
              </p>
              <button type="button" onClick={onClose} className="self-start">
                <X className="h-6 w-6 cursor-pointer text-gray-500 hover:text-black" />
              </button>
            </div>
            <div className="max-h-36 max-w-[490px] overflow-y-auto break-words whitespace-pre-line text-md">
              {/* {casherReceiveDetails?.description} */}
            </div>
            <div className="flex space-x-12">
              <p className="">Customer</p>
              <p className="text-gray-700">
                {"- " + casherReceiveDetails?.name}
              </p>
            </div>
            <div className="flex space-x-21">
              <p className="">Date</p>
              <p className="text-gray-700">
                {"- " + casherReceiveDetails?.receive_date}
              </p>
            </div>
            <div className="flex space-x-15.5">
              <p className="">Amount</p>
              <p className="text-gray-700">
                {"- " + casherReceiveDetails?.amount}
              </p>
            </div>
            <div className="flex space-x-15">
              <p className="">Remark</p>
              <p className="text-gray-700">
                {"- " + casherReceiveDetails?.remark}
              </p>
            </div>
            <div className="mt-2 mb-4 flex w-[30%] flex-col gap-2 rounded border border-gray-300">
              <img
                className="h-auto w-full"
                src={`${casherReceiveDetails?.attachments?.map((attachmentId) => attachmentId?.image_url)}`}
                alt="image"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CashReceiveDetailModal;
