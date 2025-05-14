import { Link } from "react-router-dom";
import backarrow from "../../../assets/images/icon/backarrow.svg";
import PhotoUpload from "../../uploadFile/PhotoUpload";
import SingleSelect from "../../Dropdowns/SingleSelect";
import { useState } from "react";
import { useGetCustomerListsQuery } from "../../../services/endpoints/customer.api";
import { useTownshipStore } from "@/store/useTownshipStore";
import { Breadcrumb } from "@/pages";

type UploadedPhoto = {
  file: File;
  id: string;
};

const CashReceiveRecord = () => {
  const breadcrumbItems = [
    { label: "Work Items", path: "/work-item" },
    { label: "Cash Collection", path: "/cashcollection" },
    { label: "Cash Received", path: "/cashcollection" },
    { label: "Record Cash Received", path: "/work-item/cashcollectiondetails" },
  ];

  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [customerModalVisible, setCustomerModalVisible] = useState(false);
  const [customerName, setCustomerName] = useState<number>();
  const [title, setTitle] = useState<string>("");
  const [remarks, setRemarks] = useState<string>("");

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const { checkInOuttownshipId } = useTownshipStore();

  const customerParams = {
    page_no: 1,
    per_page: 10,
  };

  const { data: customerList } = useGetCustomerListsQuery({
    params: customerParams,
    township_id: checkInOuttownshipId,
  });

  console.log(" customerList", customerList);

  const isFormValid = title.trim() !== "" && remarks.trim() !== "";
  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <div className="flex flex-col justify-between px-3  py-3">
        <div className="flex">
          <Link to={`/cashcollection`} className="flex space-x-3">
            <img src={backarrow} className="w-[10px]" alt="arrow" />
            <span className="font-semibold">Record Cash Received</span>
          </Link>
        </div>
        <div className="flex flex-row gap-4 p-4 pt-4">
          <div className="w-2/3">
            <div className="mb-4 w-full">
              <SingleSelect
                options={customerList?.data}
                selectedCustomer={customerName}
                setSelectedCustomer={setCustomerName}
                isModalOpen={customerModalVisible}
                setIsModalOpen={setCustomerModalVisible}
              />
              {errors.customerName && (
                <span className="text-red-500">{errors.customerName}</span>
              )}
            </div>
            <div className="mb-4">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                name="title"
                id="title"
                placeholder="Title *"
                className="focus:shadow-outline w-full rounded-lg border border-green-400 px-3 py-2 leading-tight text-gray-700 focus:outline-none"
              />
              {errors.title && (
                <span className="text-red-500">{errors.title}</span>
              )}
            </div>
            <PhotoUpload
              photo={photos}
              setPhoto={setPhotos}
              onePhoto={false}
              filename="task_file"
            />
            <div className="mb-4 w-full">
              <textarea
                className="mt-1 w-full rounded border border-(--color-green-300) p-2"
                rows={3}
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                placeholder="Remarks*"
              />
            </div>
            <div className="mb-4 w-full">
              <input
                type="button"
                value="Save"
                disabled={!isFormValid}
                // onClick={""}
                className={`w-full rounded-lg
                ${isFormValid ? "cursor-pointer bg-[color:var(--color-green-500)]" : "cursor-not-allowed bg-[color:var(--color-green-300)] opacity-50"} px-4 py-2 text-sm text-white hover:bg-[color:var(--color-green-700)]`}
              />
            </div>
          </div>

          <div className="w-1/3"></div>
        </div>
      </div>
    </>
  );
};

export default CashReceiveRecord;
