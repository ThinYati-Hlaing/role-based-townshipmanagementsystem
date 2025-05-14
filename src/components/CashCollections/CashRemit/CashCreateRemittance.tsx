import { Link, useNavigate } from "react-router-dom";
import backarrow from "../../../assets/images/icon/backarrow.svg";
import PhotoUpload from "../../uploadFile/PhotoUpload";
import SingleSelect from "../../Dropdowns/SingleSelect";
import { useState } from "react";
import { useGetCustomerListsQuery } from "../../../services/endpoints/customer.api";
import { useTownshipStore } from "@/store/useTownshipStore";
import { Breadcrumb } from "@/pages";
import LocalIcon from "../../../assets/index";
import search from "../../../assets/images/icon/SearchIcon.svg";
import { X } from "lucide-react";

type UploadedPhoto = {
  file: File;
  id: string;
};

const CashCreateRemittance = () => {
  const breadcrumbItems = [
    { label: "Work Items", path: "/work-item" },
    { label: "Cash Collection", path: "/cashcollection" },
    { label: "Cash Received", path: "/cashcollection" },
    { label: "Record Cash Received", path: "/work-item/cashcollectiondetails" },
  ];
  const navigate = useNavigate();

  const customersReceive = [
    {
      id: 1,
      name: "U Win Naing",
      type: "Dealer",
      amount: "50,000,000Ks",
      date: "20.12.2025",
      remark: "kbz pay-500,000 / Cash-500,00",
    },
    {
      id: 2,
      name: "U Win Naing",
      type: "Dealer",
      amount: "50,000,000Ks",
      date: "20.12.2025",
      remark: "kbz pay-500,000 / Cash-500,00",
    },
    {
      id: 3,
      name: "U Win Naing",
      type: "Dealer",
      amount: "50,000,000Ks",
      date: "20.12.2025",
      remark: "kbz pay-500,000 / Cash-500,00",
    },
    {
      id: 4,
      name: "U Win Naing",
      type: "Dealer",
      amount: "50,000,000Ks",
      date: "20.12.2025",
      remark: "kbz pay-500,000 / Cash-500,00",
    },
    {
      id: 5,
      name: "U Win Naing",
      type: "Dealer",
      amount: "50,000,000Ks",
      date: "20.12.2025",
      remark: "kbz pay-500,000 / Cash-500,00",
    },
    {
      id: 6,
      name: "U Win Naing",
      type: "Dealer",
      amount: "50,000,000Ks",
      date: "20.12.2025",
      remark: "kbz pay-500,000 / Cash-500,00",
    },
    {
      id: 7,
      name: "U Win Naing",
      type: "Dealer",
      amount: "50,000,000Ks",
      date: "20.12.2025",
      remark: "kbz pay-500,000 / Cash-500,00",
    },
    {
      id: 8,
      name: "U Win Naing",
      type: "Dealer",
      amount: "50,000,000Ks",
      date: "20.12.2025",
      remark: "kbz pay-500,000 / Cash-500,00",
    },
    {
      id: 9,
      name: "U Win Naing",
      type: "Dealer",
      amount: "50,000,000Ks",
      date: "20.12.2025",
      remark: "kbz pay-500,000 / Cash-500,00",
    },
    {
      id: 10,
      name: "U Win Naing",
      type: "Dealer",
      amount: "50,000,000Ks",
      date: "20.12.2025",
      remark: "kbz pay-500,000 / Cash-500,00",
    },
    {
      id: 11,
      name: "U Win Naing",
      type: "Dealer",
      amount: "50,000,000Ks",
      date: "20.12.2025",
      remark: "kbz pay-500,000 / Cash-500,00",
    },
    {
      id: 12,
      name: "U Win Naing",
      type: "Dealer",
      amount: "50,000,000Ks",
      date: "20.12.2025",
      remark: "kbz pay-500,000 / Cash-500,00",
    },
  ];

  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [customerModalVisible, setCustomerModalVisible] = useState(false);
  const [customerName, setCustomerName] = useState<number>();
  const [title, setTitle] = useState<string>("");
  const [remarks, setRemarks] = useState<string>("");
  const [amount, setAmount] = useState(false);
  const [searchText, setSearchText] = useState<string>("");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const { checkInOuttownshipId } = useTownshipStore();
  const [checkedRows, setCheckedRows] = useState<Record<number, boolean>>({});

  console.log("checkedRows", checkedRows);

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

  const handleCheckboxChange = (index: number) => {
    setCheckedRows((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };
  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <div className="flex flex-col justify-between px-3  py-3">
        <div className="flex">
          <Link to={`/cashcollection`} className="flex space-x-3">
            <img src={backarrow} className="w-[10px]" alt="arrow" />
            <span className="font-semibold">Create Remittance</span>
          </Link>
        </div>
        <div className="mt-4 px-4 flex">
          <div className="w-[100px] ">
            <p className="font-[600]"> Detail Form</p>
          </div>
          <div className="flex flex-row gap-4 p-4 pt-4">
            <div className="w-[900px]">
              <div className="mb-4 w-full">
                <div className="w-full">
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
                      alt=""
                    />
                  </div>
                </div>
                {errors.customerName && (
                  <span className="text-red-500">{errors.customerName}</span>
                )}
              </div>
              <div className="focus:shadow-outline w-full rounded-lg border border-green-400 px-3 py-2 leading-tight text-gray-700 focus:outline-none">
                <div
                  className="cursor-pointer "
                  onClick={() => setAmount(true)}
                  id="title"
                  // className="focus:shadow-outline w-full rounded-lg border border-green-400 px-3 py-2 leading-tight text-gray-700 focus:outline-none"
                >
                  <div>
                    {amount === false ? (
                      <span className="text-gray-500">Amount*</span>
                    ) : (
                      <div className="space-y-4">
                        <p>Payment Method</p>
                        <div className="flex justify-between items-center gap-1 rounded-full bg-gray-200 px-3 py-1 text-sm">
                          <div>
                            <span className="text-black">KBZ pay</span>
                          </div>

                          <div className="flex items-center space-x-4">
                            <span>50,000 Ks</span>
                            <img
                              className="h-4 w-4 cursor-pointer"
                              src={LocalIcon.close}
                              alt="remove"
                              onClick={() => {}}
                            />
                          </div>
                        </div>
                        <div className="flex justify-between space-x-3">
                          <div className="flex items-center">
                            <select
                              name="cash-remittance"
                              defaultValue=""
                              onChange={(e) =>
                                setTitle((e.target as HTMLSelectElement).value)
                              }
                              className="w-[300px] cursor-pointer rounded-md border  focus-visible:outline-none px-4  py-2"
                            >
                              <option value="" disabled hidden>
                                Type
                              </option>
                              <option value="kbz">KBZ pay</option>
                              <option value="aya">AYA pay</option>
                              <option value="wave">Wave pay</option>
                            </select>
                          </div>
                          <div>
                            <input
                              type="number"
                              placeholder="Amount"
                              className="w-[300px] cursor-pointer rounded-md border  focus-visible:outline-none px-4  py-2"
                            />
                          </div>

                          <button
                            className="w-[100px] border-2 border-gray-200 text-white  shadow-b-md rounded-md bg-green px-3 py-1 shadow-md cursor-pointer"
                            onClick={() => {}}
                          >
                            Add
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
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
                  className="mt-1 px-2 w-full rounded border border-(--color-green-300) py-1 focus-visible:outline-none"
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
      </div>
      {customerModalVisible && (
        <div>
          <div className="fixed inset-0 z-30 bg-black opacity-50"></div>
          <div className="fixed inset-0 z-40 flex items-center  justify-center">
            <div className="w-3/4 h-5/6 rounded-lg mt-6 bg-white px-5 shadow-lg">
              <div className=" pt-4 flex items-center justify-between">
                <div className="mr-2 w-full flex items-center rounded-md border-2 border-[#DDA718] bg-white">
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

              <div className="border border-dashed border-gray-300 p-1.5 my-2 space-x-2  rounded-md">
                <span className="inline-flex items-center gap-1 rounded-full bg-[color:var(--color-green-50)] px-3 py-1 text-sm">
                  U Thein Naing
                  <img
                    className="h-4 w-4 cursor-pointer"
                    src={LocalIcon.close}
                    alt="remove"
                    onClick={() => {}}
                  />
                </span>
              </div>

              <div className="">
                <div className="max-h-[400px] overflow-y-auto">
                  <table className="w-full border-collapse border border-gray-300 bg-[#FFFFFF] shadow-lg">
                    <thead>
                      <tr className="bg-[#FBE9B8] text-left">
                        <th className="border border-gray-300 p-2 "></th>
                        <th className="border border-gray-300 p-2">Customer</th>
                        <th className="border border-gray-300 p-2">
                          Total Amount
                        </th>
                        <th className="border border-gray-300 p-2">Date</th>
                        <th className="border border-gray-300 p-2">Remark</th>
                      </tr>
                    </thead>
                    <tbody className="select-none">
                      {customersReceive?.map((customer, index) => (
                        <tr
                          key={index}
                          className={checkedRows[index] ? "bg-green-50" : ""}
                        >
                          <td className="border border-gray-300 p-2">
                            <label className="inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                className="peer hidden"
                                checked={!!checkedRows[index]}
                                onChange={() => handleCheckboxChange(index)}
                              />
                              <span className="w-5 h-5 border border-gray-400 rounded-sm bg-white peer-checked:bg-green-500 flex items-center justify-center">
                                <svg
                                  className=" peer-checked:block w-3 h-3 text-white"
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
                            {customer.name}
                            <div className="text-gray-500">{customer.type}</div>
                          </td>
                          <td className="border border-gray-300 p-2">
                            {customer.amount}
                          </td>
                          <td className="border border-gray-300 p-2">
                            {customer.date}
                          </td>
                          <td className="border border-gray-300 p-2">
                            {customer.remark}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="flex  items-center gap-4 py-4 mb-2">
                <button
                  className="border-2 border-gray-200  shadow-b-md rounded-md px-3 py-1 shadow-md cursor-pointer"
                  onClick={() => setCustomerModalVisible(false)}
                >
                  Cancel
                </button>
                <button
                  className="border-2 border-gray-200 text-white  shadow-b-md rounded-md bg-green px-3 py-1 shadow-md cursor-pointer"
                  onClick={() => {}}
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
