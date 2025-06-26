import React from "react";
import localIcon from "../../assets/index";
import { useNavigate } from "react-router-dom";
import useTranslation from "@/hooks/useTranslation";

interface bannerProps {
  customerDetail: {
    id: number;
    name: string;
    land_acre: string;
    crops: {
      id: number;
      name: string;
    }[];
    remark: string;
    attachment_ids: [];
    phone: string;
    suppliers: string;
    type: [
      {
        id: number;
        type_name: string;
      },
    ];
    township: {
      id: number;
      township: string;
      state: {
        id: number;
        state: string;
      };
    };
  };
  customerDeleteModal: boolean;
  setCustomerDeleteModal: React.Dispatch<React.SetStateAction<boolean>>;
  customerDeleteHandler: () => void;
  reason: string;
  setReason: React.Dispatch<React.SetStateAction<string>>;
}

const CustomerDetailBanner: React.FC<bannerProps> = ({
  customerDetail,
  customerDeleteModal,
  setCustomerDeleteModal,
  customerDeleteHandler,
  reason,
  setReason,
}) => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  if (!customerDetail) return null;
  const { name, land_acre, crops, remark, phone, suppliers, type, township } =
    customerDetail;

  return (
    <>
      <div className="rounded-lg border border-gray-100 p-4 shadow-lg">
        <div className="flex flex-row items-center justify-between">
          <div className="mb-2 flex flex-row items-center gap-8">
            <img src={localIcon.Simplification} alt="" />
            <div className="space-y-2">
              <div>
                <span>{name}</span>{" "}
                <span>({type?.map((item) => item.type_name).join(", ")})</span>
              </div>
              <div className="flex flex-row items-center gap-4">
                <img src={localIcon?.phone} alt="phone" />
                <span>{phone}</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <button
              className="cursor-pointer rounded-md border border-[color:var(--color-yellow-500)] px-2 py-2 text-[color:var(--color-yellow-500)] shadow-md"
              onClick={() =>
                navigate(`/update-customer/${customerDetail?.id}`, {
                  state: { customerDetail, townshipId: township?.id },
                })
              }
            >
              {t("update")}
            </button>
            <button
              className="cursor-pointer rounded-md border border-[color:var(--color-red-500)] px-2 py-2 text-[color:var(--color-red-500)] shadow-md"
              onClick={() => setCustomerDeleteModal(true)}
            >
              {t("Delete")}
            </button>
          </div>
        </div>
        <div className="grid grid-cols-[180px_10px_auto] gap-x-2 gap-y-1">
          <span className="font-medium">Land Acre</span>
          <span>-</span>
          <span>
            {land_acre} {t("Acre")}
          </span>
          <span className="font-medium">{t("Crops")}</span>
          <span>-</span>
          <span>
            {crops?.length > 0
              ? crops.map((crop) => crop.name).join(", ")
              : "-"}
          </span>
          <span className="font-medium">{t("Supplier Companies")}</span>
          <span>-</span>
          <span>{suppliers}</span>
          <span className="font-medium">{t("Remark")}</span>
          <span>-</span>
          <span>{remark}</span>
        </div>
      </div>
      {customerDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.5)]">
          <div className="m-4 w-[350px] rounded-lg border-l-[5px] border-[color:var(--color-red-700)] bg-white p-4 shadow-md">
            <div className="mb-4 flex flex-row items-center justify-start gap-2">
              <img
                src={localIcon.deleteCustomer}
                alt="delete-customer"
                width={30}
                height={30}
              />
              <span>{t("Delete customer profile")}</span>
            </div>
            <div>
              <p className="text-sm">
                {t("Are you sure you want to delete this customer profile?")}
              </p>
              <textarea
                name="reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                id="reason"
                className="mt-2 h-[100px] w-full rounded-md border border-[color:var(--color-green-500)] p-2 focus:outline-none"
                placeholder={t("Reason for customer profile deletion")}
              ></textarea>
            </div>
            <div className="mt-2 flex w-full flex-row items-center justify-center gap-2">
              <button
                className="w-full cursor-pointer rounded-md border border-[color:var(--color-neutral-300)] px-4 py-2 shadow-md"
                onClick={() => setCustomerDeleteModal(false)}
              >
                {t("Cancel")}
              </button>
              <button
                className="w-full cursor-pointer rounded-md border bg-[color:var(--color-red-700)] px-4 py-2 text-white shadow-md"
                onClick={customerDeleteHandler}
              >
                {t("Delete")}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CustomerDetailBanner;
