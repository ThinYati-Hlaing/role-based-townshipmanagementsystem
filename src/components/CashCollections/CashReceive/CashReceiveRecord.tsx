import { Link, useNavigate, useSearchParams } from "react-router-dom";
import backarrow from "../../../assets/images/icon/backarrow.svg";
import PhotoUpload from "../../uploadFile/PhotoUpload";
import SingleSelect from "../../Dropdowns/SingleSelect";
import { useEffect, useState } from "react";
import { useGetCustomerListsQuery } from "../../../services/endpoints/customer.api";
import { useTownshipStore } from "@/store/useTownshipStore";
import { Breadcrumb } from "@/pages";
import {
  useCreateCashReceiveCollectionMutation,
  useGetCashCollectionReceiveDetailListQuery,
  useUpdateCashReceiveMutation,
} from "@/services/endpoints/cashcollection.api";
import { useForm } from "react-hook-form";
import useTranslation from "@/hooks/useTranslation";

type FileItem = {
  id: string | number;
  file_url: string;
  type: "image" | "file";
  name?: string;
};

type FormValues = {
  customerName: number | undefined;
  amount: number;
  remarks: string;
};

const CashReceiveRecord = () => {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isValid },
    watch,
  } = useForm<FormValues>({
    mode: "onChange",
    defaultValues: {
      customerName: undefined,
      amount: undefined,
      remarks: "",
    },
  });
  const { t } = useTranslation();
  const breadcrumbItems = [
    { label: "Work Items", path: "/work-item" },
    { label: t("Cash Collection"), path: "/cashcollection" },
    { label: t("Cash Received"), path: "/cashcollection" },
    {
      label: t("Record Cash Received"),
      path: "/work-item/cashcollectiondetails",
    },
  ];

  const [photos, setPhotos] = useState<FileItem[]>([]);
  const [customerModalVisible, setCustomerModalVisible] = useState(false);
  const [searchParams] = useSearchParams();
  const editId = searchParams.get("id");

  const { townshipId } = useTownshipStore();

  const [createCashReceive] = useCreateCashReceiveCollectionMutation();
  const [updateCashReceive] = useUpdateCashReceiveMutation();

  const navigate = useNavigate();

  const customerParams = {
    page_no: 1,
    per_page: 10,
  };

  const { data: customerList } = useGetCustomerListsQuery({
    params: customerParams,
    township_id: townshipId,
  });

  const { data: cashReceive, refetch } =
    useGetCashCollectionReceiveDetailListQuery(
      { id: editId },
      {
        skip: !editId,
      },
    );

  useEffect(() => {
    if (editId && cashReceive) {
      reset({
        customerName: cashReceive.customer_id.id,
        amount: cashReceive.amount,
        remarks: cashReceive.remark,
      });
      setPhotos(
        (
          cashReceive.attachments as {
            id: string | number;
            image_url: string;
          }[]
        ).map((attachment) => ({
          id: attachment.id,
          file_url: attachment.image_url,
          type: attachment.image_url ? "image" : "file",
        })),
      );
      setCustomerModalVisible(true);
    }
  }, [editId, cashReceive, reset]);

  const selectedCustomer = watch("customerName");
  const onSubmit = async (formData: FormValues) => {
    try {
      if (editId) {
        await updateCashReceive({
          id: editId,
          data: {
            customer_id: selectedCustomer,
            amount: formData.amount,
            remark: formData.remarks,
            attachment_ids: photos.map((photo) => photo.id),
          },
        }).unwrap();
        await refetch();
        reset({
          customerName: undefined,
          amount: undefined,
          remarks: "",
        });
        setPhotos([]);
      } else {
        await createCashReceive({
          data: {
            township_id: townshipId,
            customer_id: selectedCustomer,
            amount: formData.amount,
            remark: formData.remarks,
            attachment_ids: photos.map((photo) => (photo as any).id),
          },
        }).unwrap();
        reset();
        setPhotos([]);
      }
      navigate("/cashcollection?status=receive");
    } catch (error) {
      console.error("Failed to create cash receive", error);
    }
  };
  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <div className="flex flex-col justify-between px-3 py-3">
        <div className="flex">
          <Link
            to={`/cashcollection?status=receive`}
            className="flex space-x-3"
          >
            <img src={backarrow} className="w-[10px]" alt="arrow" />
            <span className="font-semibold">Record Cash Received</span>
          </Link>
        </div>
        <form action="" onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-row gap-4 p-4 pt-4">
            <div className="w-2/3">
              <div className="mb-4 w-full">
                <SingleSelect
                  options={customerList?.data}
                  selectedCustomer={selectedCustomer}
                  setSelectedCustomer={(val: number | undefined) =>
                    setValue("customerName", val, { shouldValidate: true })
                  }
                  isModalOpen={customerModalVisible}
                  setIsModalOpen={setCustomerModalVisible}
                />
                {errors.customerName && (
                  <span className="text-red-500">
                    {errors.customerName.message}
                  </span>
                )}
              </div>
              <div className="mb-4">
                <input
                  type="number"
                  {...register("amount", { required: "Title is required" })}
                  placeholder="Amount *"
                  className="focus:shadow-outline w-full rounded-lg border border-green-400 px-3 py-2 leading-tight text-gray-700 focus:outline-none"
                />
                {errors.amount && (
                  <span className="text-red-500">{errors.amount.message}</span>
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
                  {...register("remarks", { required: "Remarks are required" })}
                  className="mt-1 w-full rounded border border-(--color-green-300) p-2 focus-visible:outline-none"
                  rows={3}
                  placeholder="Remarks*"
                />
                {errors.remarks && (
                  <span className="text-red-500">{errors.remarks.message}</span>
                )}
              </div>
              <div className="mb-4 w-full">
                <button
                  type="submit"
                  disabled={!isValid}
                  className={`w-full rounded-lg ${isValid ? "cursor-pointer bg-[color:var(--color-green-500)]" : "cursor-not-allowed bg-[color:var(--color-green-300)] opacity-50"} px-4 py-2 text-sm text-white hover:bg-[color:var(--color-green-700)]`}
                >
                  {editId ? "Update" : "Save"}
                </button>
              </div>
            </div>

            <div className="w-1/3"></div>
          </div>
        </form>
      </div>
    </>
  );
};

export default CashReceiveRecord;
