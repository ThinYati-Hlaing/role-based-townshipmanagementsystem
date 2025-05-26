import { Link, useNavigate, useSearchParams } from "react-router-dom";
import backarrow from "../../../assets/images/icon/backarrow.svg";
import PhotoUpload from "../../uploadFile/PhotoUpload";
import { useEffect, useState } from "react";
// import { useGetCustomerListsQuery } from "../../../services/endpoints/customer.api";
import { useTownshipStore } from "@/store/useTownshipStore";
import { Breadcrumb } from "@/pages";
import LocalIcon from "../../../assets/index";
import search from "../../../assets/images/icon/SearchIcon.svg";
import { X } from "lucide-react";
import {
  // useApproveCashRemittanceMutation,
  useCreateCasheceiptMutation,
  useCreateCashRemitCollectionMutation,
  useGetCashCollectionRemitDetailListQuery,
  useGetCashPaymentTypeQuery,
  useGetCashReceiveListQuery,
  useRemoveCashRemittanceMutation,
  useUpdateCashRemitMutation,
} from "@/services/endpoints/cashcollection.api";
import { skipToken } from "@reduxjs/toolkit/query";
import ArrowTopRightIcon from "../../../assets/images/icon/arrow-top-right.svg";
import DeleteIcon from "../../../assets/images/icon/deletecircle.svg";
import { useForm } from "react-hook-form";

type UploadedPhoto = {
  id: string;
  file_url: string;
  type: "image" | "file";
  name?: string;
};

const CashCreateRemittance = () => {
  const {
    register,
    handleSubmit,
    reset,
    // formState: { errors, isValid },
    watch,
  } = useForm<any>({
    mode: "onChange",
    defaultValues: {
      customerName: undefined,
      amount: undefined,
      remarks: "",
    },
  });

  const breadcrumbItems = [
    { label: "Work Items", path: "/work-item" },
    { label: "Cash Collection", path: "/cashcollection" },
    { label: "Cash Received", path: "/cashcollection" },
    { label: "Record Cash Received", path: "/work-item/cashcollectiondetails" },
  ];

  // const customersReceive = [
  //   {
  //     id: 1,
  //     name: "U Win Naing",
  //     type: "Dealer",
  //     amount: "50,000,000Ks",
  //     date: "20.12.2025",
  //     remark: "kbz pay-500,000 / Cash-500,00",
  //   },
  //   {
  //     id: 2,
  //     name: "U Win Naing",
  //     type: "Dealer",
  //     amount: "50,000,000Ks",
  //     date: "20.12.2025",
  //     remark: "kbz pay-500,000 / Cash-500,00",
  //   },
  //   {
  //     id: 3,
  //     name: "U Win Naing",
  //     type: "Dealer",
  //     amount: "50,000,000Ks",
  //     date: "20.12.2025",
  //     remark: "kbz pay-500,000 / Cash-500,00",
  //   },
  //   {
  //     id: 4,
  //     name: "U Win Naing",
  //     type: "Dealer",
  //     amount: "50,000,000Ks",
  //     date: "20.12.2025",
  //     remark: "kbz pay-500,000 / Cash-500,00",
  //   },
  //   {
  //     id: 5,
  //     name: "U Win Naing",
  //     type: "Dealer",
  //     amount: "50,000,000Ks",
  //     date: "20.12.2025",
  //     remark: "kbz pay-500,000 / Cash-500,00",
  //   },
  //   {
  //     id: 6,
  //     name: "U Win Naing",
  //     type: "Dealer",
  //     amount: "50,000,000Ks",
  //     date: "20.12.2025",
  //     remark: "kbz pay-500,000 / Cash-500,00",
  //   },
  //   {
  //     id: 7,
  //     name: "U Win Naing",
  //     type: "Dealer",
  //     amount: "50,000,000Ks",
  //     date: "20.12.2025",
  //     remark: "kbz pay-500,000 / Cash-500,00",
  //   },
  //   {
  //     id: 8,
  //     name: "U Win Naing",
  //     type: "Dealer",
  //     amount: "50,000,000Ks",
  //     date: "20.12.2025",
  //     remark: "kbz pay-500,000 / Cash-500,00",
  //   },
  //   {
  //     id: 9,
  //     name: "U Win Naing",
  //     type: "Dealer",
  //     amount: "50,000,000Ks",
  //     date: "20.12.2025",
  //     remark: "kbz pay-500,000 / Cash-500,00",
  //   },
  //   {
  //     id: 10,
  //     name: "U Win Naing",
  //     type: "Dealer",
  //     amount: "50,000,000Ks",
  //     date: "20.12.2025",
  //     remark: "kbz pay-500,000 / Cash-500,00",
  //   },
  //   {
  //     id: 11,
  //     name: "U Win Naing",
  //     type: "Dealer",
  //     amount: "50,000,000Ks",
  //     date: "20.12.2025",
  //     remark: "kbz pay-500,000 / Cash-500,00",
  //   },
  //   {
  //     id: 12,
  //     name: "U Win Naing",
  //     type: "Dealer",
  //     amount: "50,000,000Ks",
  //     date: "20.12.2025",
  //     remark: "kbz pay-500,000 / Cash-500,00",
  //   },
  // ];

  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [customerModalVisible, setCustomerModalVisible] = useState(false);
  const [amount, setAmount] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState<number | string>("");
  const [paymentMethods, setPaymentMethods] = useState<
    {
      id: any;
      type: string;
      amount: string | number;
    }[]
  >([]);
  const [selectedTypeId, setSelectedTypeId] = useState<number | "">("");
  console.log("selectedTypeId", selectedTypeId);
  console.log("paymentMethods", paymentMethods);
  const [searchText, setSearchText] = useState<string>("");

  const { checkInOuttownshipId } = useTownshipStore();
  const [checkedRows, setCheckedRows] = useState<number[]>([]);

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get("id");

  type CashReceive = {
    id: number;
    customer_id: {
      name: string;
      type_id?: {
        name: string;
      };
    };
    amount: number;
    date: string;
    remark: string;
  };

  const [filteredOptions, setFilteredOptions] = useState<CashReceive[]>([]);
  const [selectedOptions, setSelectedOptions] = useState<CashReceive[]>([]);

  // const customerParams = {
  //   page_no: 1,
  //   per_page: 10,
  // };

  // const { data: customerList } = useGetCustomerListsQuery({
  //   params: customerParams,
  //   township_id: checkInOuttownshipId,
  // });

  // console.log(" customerList", customerList);

  const { data: cashReceives } = useGetCashReceiveListQuery(
    checkInOuttownshipId
      ? { township_id: checkInOuttownshipId, status: "to_remit" }
      : skipToken
  );

  const { data: cashRemit } = useGetCashCollectionRemitDetailListQuery(
    { id: editId },
    {
      skip: !editId,
    }
  );

  console.log("cashRemit", cashRemit);

  const [createCashRemit] = useCreateCashRemitCollectionMutation();
  const [createCashReceipt] = useCreateCasheceiptMutation();
  const [updateCashRemit] = useUpdateCashRemitMutation();
  // const [deleteCashReceive] = useDeleteCashReceiveMutation();
  const [removeCashRemittance] = useRemoveCashRemittanceMutation();
  // const [approveCashRemit] = useApproveCashRemittanceMutation();
  const { data: paymentTypeList } = useGetCashPaymentTypeQuery({});

  useEffect(() => {
    setFilteredOptions(cashReceives?.data || []);
  }, [cashReceives?.data]);

  useEffect(() => {
    if (editId && cashRemit) {
      reset({
        remarks: cashRemit?.remark,
      });
      setSelectedOptions(
        (cashRemit.cash_receive_ids || []).map((item: any) => ({
          id: item.id,
          customer_id: item.customer_id,
          amount: item.amount,
          date: item.date || "", // Provide default if missing
          remark: item.remark || "", // Provide default if missing
        }))
      );
      console.log(
        "cashRemit",
        cashRemit?.cash_receive_ids?.map((item: any) => item.id)
      );
      // setCheckedRows(cashRemit?.cash_receive_ids?.map((item: any) => item.id));
      setPaymentMethods(
        (cashRemit?.payment_receipts?.map((receipt) => ({
          id: receipt?.id,
          type: receipt?.payment_type?.name || "",
          amount: receipt?.amount,
        })) as { id: any; type: string; amount: string | number }[]) || []
      );
      setPhotos(
        (
          cashRemit.attachments as {
            id: string | number;
            image_url: string;
          }[]
        ).map((attachment) => ({
          id: String(attachment.id),
          file_url: attachment.image_url,
          type: attachment.image_url ? "image" : "file",
        }))
      );
      setAmount(true);
    }
  }, [cashRemit, editId, filteredOptions, paymentTypeList]);

  const remark = watch("remarks");
  const isFormValid =
    selectedOptions.length > 0 &&
    paymentMethods.length > 0 &&
    remark &&
    remark.trim().length > 0;
  const handleCheckboxChange = (id: number) => {
    setCheckedRows((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };
  const handleRemove = async (id: number) => {
    try {
      await removeCashRemittance({
        id: editId,
        remittance_id: id,
      }).unwrap();
      setCheckedRows((prev: number[]) => prev.filter((item) => item !== id));
      // setSelectedOptions((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.error("Failed to delete cash receive:", error);
    }
  };

  const handleSaveCheckedRows = () => {
    const selected = filteredOptions.filter((item) =>
      checkedRows.includes(item.id)
    );

    console.log("selected", selected);
    setSelectedOptions(selected);
    setCustomerModalVisible(false);
  };

  const handleAddPaymentMethod = async () => {
    if (!selectedTypeId || !paymentAmount) return;
    const selectedTypeLists = Array.isArray(paymentTypeList)
      ? paymentTypeList.find((list) => list.id === selectedTypeId)
      : undefined;

    try {
      const response = await createCashReceipt({
        data: {
          amount: Number(paymentAmount),
          payment_type_id: selectedTypeId,
        },
      }).unwrap();
      console.log("response", response);

      setPaymentMethods((prev) => [
        ...prev,
        {
          id: response?.receipt_id,
          type: selectedTypeLists?.type_name || "",
          amount: paymentAmount,
        },
      ]);
      setSelectedTypeId("");
      setPaymentAmount("");
    } catch (error) {
      console.error("Failed to create cash receipt:", error);
    }
  };
  const onSubmit = async (data: CashRemitType) => {
    console.log("totalAmount", totalAmount);
    try {
      if (editId) {
        await updateCashRemit({
          id: editId,
          data: {
            remark: data.remarks,
            total_amount: totalAmount,
            attachment_ids: photos.map((photo) => (photo as any).id),
            cash_receive_ids: checkedRows,
            receipt_ids: paymentMethods.map((item) => item.id),
          },
        }).unwrap();
        reset();
        setPhotos([]);
        setSelectedOptions([]);
        setPaymentMethods([]);
        setCheckedRows([]);
        navigate("/cashcollection?status=remitted");
      } else {
        await createCashRemit({
          data: {
            township_id: checkInOuttownshipId,
            remark: data.remarks,
            total_amount: totalAmount,
            attachment_ids: photos.map((photo) => (photo as any).id),
            cash_receive_ids: checkedRows,
            receipt_ids: paymentMethods.map((item) => item.id),
          },
        }).unwrap();
      }
      reset();
      setPhotos([]);
      setSelectedOptions([]);
      setPaymentMethods([]);
      setCheckedRows([]);
      navigate("/cashcollection?status=remitted");
    } catch (error) {
      console.log("error", error);
    }
  };
  const totalAmount = selectedOptions.reduce(
    (sum, pm) => sum + Number(pm.amount),
    0
  );

  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <div className="flex flex-col justify-between px-3 py-3">
        <div className="flex">
          <Link to={`/cashcollection`} className="flex space-x-3">
            <img src={backarrow} className="w-[10px]" alt="arrow" />
            <span className="font-semibold">Create Remittance</span>
          </Link>
        </div>
        <div className="mt-4 flex px-4">
          <div className="min-w-[100px]">
            <p className="font-[600]"> Detail Form</p>
          </div>
          <form action="" onSubmit={handleSubmit(onSubmit)}>
            <div className="flex flex-row gap-4 p-4 pt-4">
              <div className="">
                <div className="mb-4 max-w-[200px] sm:min-w-[300px] md:min-w-[300px] lg:min-w-[500px] xl:min-w-[600px]">
                  <div className="  max-w-[350px] lg:max-w-full xl:max-w-full">
                    <div
                      onClick={() => setCustomerModalVisible(true)}
                      className="relative flex cursor-pointer flex-row items-center rounded-lg border border-green-400 px-3 py-2"
                    >
                      <div>
                        <span className="text-gray-500">Receive*</span>
                      </div>
                      <img
                        className="absolute right-2"
                        src={LocalIcon.smallDown}
                        alt="downarrow"
                      />
                    </div>
                  </div>
                  {selectedOptions?.map((selectedReceive) => (
                    <div className="max-w-[350px] lg:max-w-full xl:max-w-full flex px-3 my-1 rounded-md bg-[#FEF8E8] py-2">
                      <div className="flex w-full justify-between items-center">
                        <div>
                          {selectedReceive?.customer_id?.name}
                          {selectedReceive?.customer_id?.type_id?.name && (
                            <>({selectedReceive?.customer_id?.type_id?.name})</>
                          )}
                        </div>
                        <div className="flex items-center gap-3">
                          <span>{selectedReceive?.amount} Ks</span>
                          <img
                            className="h-4 w-4 cursor-pointer"
                            src={ArrowTopRightIcon}
                            alt="arrow"
                            // onClick={() => handleSelect(undefined)}
                          />
                          <img
                            className="h-4 w-4 cursor-pointer"
                            src={DeleteIcon}
                            alt="arrow"
                            onClick={() => handleRemove(selectedReceive.id)}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                  {totalAmount > 0 && (
                    <div className="max-w-[350px] lg:max-w-full xl:max-w-full flex   justify-between items-center gap-1 px-3 rounded-md bg-[#FBE9B8] py-2">
                      <span> Total Amount</span>
                      <span>{totalAmount + "Ks"}</span>
                    </div>
                  )}

                  {/* {errors.customerName && (
                  <span className="text-red-500">{errors.customerName}</span>
                )} */}
                </div>
                <div className="focus:shadow-outline max-w-[350px] lg:max-w-full xl:max-w-full rounded-lg border border-green-400 px-3 py-2 leading-tight text-gray-700 focus:outline-none">
                  <div
                    className="cursor-pointer"
                    onClick={() => setAmount(true)}
                    id="title"
                  >
                    <div>
                      {amount === false ? (
                        <span className="text-gray-500">Amount*</span>
                      ) : (
                        <div className="space-y-4">
                          <p>Payment Method</p>
                          {paymentMethods &&
                            paymentMethods.map((method, idx) => {
                              return (
                                <div
                                  key={idx}
                                  className="flex items-center justify-between gap-1 rounded-full bg-gray-200 px-3 py-1 text-sm"
                                >
                                  <div>
                                    <span className="text-black">
                                      {method.type}
                                    </span>
                                  </div>
                                  <div className="flex items-center space-x-4">
                                    <span>
                                      {method.amount
                                        ? `${method.amount} Ks`
                                        : "0 Ks"}
                                    </span>
                                    <img
                                      className="h-4 w-4 cursor-pointer"
                                      src={LocalIcon.close}
                                      alt="remove"
                                      onClick={() =>
                                        setPaymentMethods(
                                          paymentMethods.filter(
                                            (_, i) => i !== idx
                                          )
                                        )
                                      }
                                    />
                                  </div>
                                </div>
                              );
                            })}

                          <div className="flex justify-between items-center gap-x-3 w-full max-w-xl">
                            <select
                              name="cash-remittance"
                              value={selectedTypeId}
                              onChange={(e) =>
                                setSelectedTypeId(Number(e.target.value))
                              }
                              className="w-full sm:w-48 flex-1 min-w-0 cursor-pointer rounded-md border px-4 py-2 focus-visible:outline-none"
                            >
                              <option value="" disabled hidden>
                                Type
                              </option>
                              {Array.isArray(paymentTypeList) &&
                                paymentTypeList.map((type: CashPaymentType) => (
                                  <option key={type.id} value={type.id}>
                                    {type.type_name}
                                  </option>
                                ))}
                            </select>
                            <input
                              type="number"
                              placeholder="Amount"
                              value={paymentAmount}
                              onChange={(e) => setPaymentAmount(e.target.value)}
                              className="w-full sm:w-48 flex-1 min-w-0  cursor-pointer rounded-md border px-4 py-2 focus-visible:outline-none"
                            />
                            <button
                              type="button"
                              className="shadow-b-md bg-green w-24 cursor-pointer rounded-md border-2 border-gray-200 px-3 py-2 text-white shadow-md"
                              onClick={handleAddPaymentMethod}
                            >
                              Add
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  {/* {errors.title && (
                  <span className="text-red-500">{errors.title}</span>
                )} */}
                </div>
                <div className=" max-w-[350px] lg:max-w-full xl:max-w-full">
                  <PhotoUpload
                    photo={photos}
                    setPhoto={setPhotos}
                    onePhoto={false}
                    filename="task_file"
                  />
                </div>

                <div className="mb-4 w-full  max-w-[350px] lg:max-w-full xl:max-w-full">
                  <textarea
                    {...register("remarks", {
                      required: "Remarks is required",
                    })}
                    className="mt-1 w-full rounded border border-(--color-green-300) px-2 py-1 focus-visible:outline-none"
                    rows={3}
                    placeholder="Remarks*"
                  />
                </div>
                <div className="mb-4 w-full  max-w-[350px] lg:max-w-full xl:max-w-full">
                  <input
                    type="submit"
                    value="Save"
                    disabled={!isFormValid}
                    className={`w-full rounded-lg ${isFormValid ? "cursor-pointer bg-[color:var(--color-green-500)]" : "cursor-not-allowed bg-[color:var(--color-green-300)] opacity-50"} px-4 py-2 text-sm text-white hover:bg-[color:var(--color-green-700)]`}
                  />
                </div>
              </div>

              <div className="w-1/3"></div>
            </div>
          </form>
        </div>
      </div>
      {customerModalVisible && (
        <div>
          <div className="fixed inset-0 z-30 bg-black opacity-50"></div>
          <div className="fixed inset-0 z-40 flex items-center justify-center">
            <div className="mt-6 h-5/6 w-3/4 rounded-lg bg-white px-5 shadow-lg">
              <div className="flex items-center justify-between pt-4 py-4">
                <div className="mr-2 flex w-full items-center rounded-md border-2 border-[#DDA718] bg-white">
                  <img src={search} alt="Search" className="ml-3 h-4 w-4" />

                  <input
                    type="text"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    placeholder="Search"
                    className="w-full border-gray-300 px-2 py-1.5 text-sm focus:outline-none"
                  />
                </div>{" "}
                <button
                  type="button"
                  onClick={() => setCustomerModalVisible(false)}
                >
                  <X className="h-6 w-6 cursor-pointer text-gray-500 hover:text-black" />
                </button>
              </div>
              {checkedRows.length > 0 && (
                <div className="my-2 space-x-2 rounded-md border border-dashed border-gray-300 p-1.5">
                  {checkedRows?.map((id) => {
                    const user = cashReceives?.data?.find(
                      (cashreceive) => cashreceive.id === id
                    );
                    console.log("checkedRows", checkedRows);
                    console.log("cashReceives", cashReceives);

                    return (
                      <span
                        key={id}
                        className="inline-flex items-center gap-1 rounded-full bg-[color:var(--color-green-50)] px-3 py-1 text-sm"
                      >
                        {user?.customer_id?.name}
                        <img
                          className="h-4 w-4 cursor-pointer"
                          src={LocalIcon.close}
                          alt=""
                          onClick={() => handleRemove(id)}
                        />
                      </span>
                    );
                  })}
                </div>
              )}
              {/* <div className="my-2 space-x-2 rounded-md border border-dashed border-gray-300 p-1.5">
                <span className="inline-flex items-center gap-1 rounded-full bg-[color:var(--color-green-50)] px-3 py-1 text-sm">
                  U Thein Naing
                  <img
                    className="h-4 w-4 cursor-pointer"
                    src={LocalIcon.close}
                    alt="remove"
                    onClick={() => {}}
                  />
                </span>
              </div> */}
              <div className="">
                <div className="max-h-[400px] overflow-y-auto">
                  <table className="w-full border-collapse border border-gray-300 bg-[#FFFFFF] shadow-lg">
                    <thead>
                      <tr className="bg-[#FBE9B8] text-left">
                        <th className="border border-gray-300 p-2"></th>
                        <th className="border border-gray-300 p-2">Customer</th>
                        <th className="border border-gray-300 p-2">
                          Total Amount
                        </th>
                        <th className="border border-gray-300 p-2">Date</th>
                        <th className="border border-gray-300 p-2">Remark</th>
                      </tr>
                    </thead>
                    <tbody className="select-none">
                      {filteredOptions?.map((cashreceive, index) => (
                        <tr
                          key={index}
                          className={
                            checkedRows?.includes(cashreceive?.id)
                              ? "bg-green-50"
                              : ""
                          }
                        >
                          <td className="border border-gray-300 p-2">
                            <label className="inline-flex cursor-pointer items-center">
                              <input
                                type="checkbox"
                                className="peer hidden"
                                checked={checkedRows?.includes(cashreceive?.id)}
                                onChange={() =>
                                  handleCheckboxChange(cashreceive.id)
                                }
                              />
                              <span className="flex h-5 w-5 items-center justify-center rounded-sm border border-gray-400 bg-white peer-checked:bg-green-500">
                                <svg
                                  className="h-3 w-3 text-white peer-checked:block"
                                  xmlns="http://www.w3.org/2000/svg"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                  strokeWidth={3}
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M5 13l4 4L19 7"
                                  />
                                </svg>
                              </span>
                            </label>
                          </td>
                          <td className="border border-gray-300 p-2">
                            {cashreceive?.customer_id?.name}
                            <div className="text-gray-500">
                              {cashreceive?.customer_id?.type_id?.name}
                            </div>
                          </td>
                          <td className="border border-gray-300 p-2">
                            {cashreceive?.amount}
                          </td>
                          <td className="border border-gray-300 p-2">
                            {cashreceive?.date}
                          </td>
                          <td className="border border-gray-300 p-2">
                            {cashreceive?.remark}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="mb-2 flex items-center gap-4 py-4">
                <button
                  className="shadow-b-md cursor-pointer rounded-md border-2 border-gray-200 px-3 py-1 shadow-md"
                  onClick={() => setCustomerModalVisible(false)}
                >
                  Cancel
                </button>
                <button
                  className="shadow-b-md bg-green cursor-pointer rounded-md border-2 border-gray-200 px-3 py-1 text-white shadow-md"
                  onClick={handleSaveCheckedRows}
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CashCreateRemittance;
