import React from "react";
import localIcon from "../../assets/index";

interface bannerProps {
  customerDetail: {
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
  };
  customerDeleteModal: boolean;
  customerDeleteHandler: () => void;
}

const CustomerDetailBanner: React.FC<bannerProps> = ({
  customerDetail,
  customerDeleteModal,
  customerDeleteHandler,
}) => {
  if (!customerDetail) return null;
  const {
    name,
    land_acre,
    crops,
    remark,
    attachment_ids,
    phone,
    suppliers,
    type,
  } = customerDetail;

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
            <button className="cursor-pointer rounded-md border border-[color:var(--color-yellow-500)] px-2 py-2 text-[color:var(--color-yellow-500)] shadow-md">
              Update
            </button>
            <button
              className="cursor-pointer rounded-md border border-[color:var(--color-red-500)] px-2 py-2 text-[color:var(--color-red-500)] shadow-md"
              onClick={customerDeleteHandler}
            >
              Delete
            </button>
          </div>
        </div>
        <div className="grid grid-cols-[180px_10px_auto] gap-x-2 gap-y-1">
          <span className="font-medium">Land Acre</span>
          <span>-</span>
          <span>{land_acre} acre</span>
          <span className="font-medium">Crops</span>
          <span>-</span>
          <span>
            {crops?.length > 0
              ? crops.map((crop) => crop.name).join(", ")
              : "-"}
          </span>
          <span className="font-medium">Supplier companies</span>
          <span>-</span>
          <span>{suppliers}</span>
          <span className="font-medium">Remark</span>
          <span>-</span>
          <span>{remark}</span>
        </div>
      </div>
      {customerDeleteModal && <div>delete modal</div>}
    </>
  );
};

export default CustomerDetailBanner;
