import { useDebounce } from "@/hooks/useDebounce";
import { useGetTownshipsQuery } from "@/services/endpoints/township.api";
import { useEffect, useState } from "react";
import dropdownIcon from "../../assets/images/icon/headerdropdown.svg";
import search from "../../assets/images/icon/search.svg";
import { useGetEmployeeListQuery } from "@/services/endpoints/employeeList.api";
import { useGetCashReceiveListQuery } from "@/services/endpoints/cashcollection.api";
import { Link, useNavigate } from "react-router-dom";
import CasherRemittanceTable from "./CasherRemittanceTable";
import { skipToken } from "@reduxjs/toolkit/query";
import Pagination from "../Pagination/Pagination";
import { useLangStore } from "@/hooks/useLangStore";

// const years = Array.from({ length: 6 }, (_, i) => 2020 + i).sort(
//   (a, b) => b - a
// );

const minYear = 2020;
const currentYear = new Date().getFullYear();
const years: number[] = [];
for (let y = currentYear; y >= minYear; y--) {
  years.push(y);
}
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const CasherCollection = () => {
  const [cashtype, setCashtype] = useState<string>("cashreceive");
  const [searchText, setSearchText] = useState("");

  const [employeeSearchText, setEmployeeSearchText] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState<string>("");
  const [employeeId, setEmployeeId] = useState<number | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isEmployeeDropdown, setIsEmployeeDropdown] = useState(false);
  const debouncedRegionSearchText = useDebounce(searchText, 200);
  const debouncedEmployeeSearchText = useDebounce(employeeSearchText, 200);
  const [isMonthYearDropdownOpen, setIsMonthYearDropdownOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const lang = useLangStore((state) => state.lang);
  const currentDate = new Date();

  const defaultValue = `${months[currentDate.getMonth()]}, ${currentDate.getFullYear()}`;
  const [selected, setSelected] = useState(defaultValue);
  const [selectedMonth, selectedYear] = selected.split(", ");

  const yearNumber = Number(selectedYear);
  const monthNumber = months.findIndex((m) => m === selectedMonth) + 1;
  const monthYearOptionsList: string[] = [];
  for (let y = currentYear; y >= minYear; y--) {
    const startMonth = y === currentYear ? currentDate.getMonth() : 11;
    for (let m = startMonth; m >= 0; m--) {
      monthYearOptionsList.push(`${months[m]}, ${y}`);
    }
  }

  const monthYearOptions = [
    defaultValue,
    ...monthYearOptionsList.filter((option) => option !== defaultValue),
  ];

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const status = params.get("status");
    if (status) {
      setCashtype(status === "cashreceive" ? "cashreceive" : "cashremitted");
    } else {
      setCashtype("cashreceive");
      navigate("/cashercollection?status=cashreceive", { replace: true });
    }
  }, [location.search]);

  const navigate = useNavigate();
  const { data: regions } = useGetTownshipsQuery({
    keyword: debouncedRegionSearchText,
    lang: lang,
  });

  const [selectedRegion, setSelectedRegion] = useState<string>("");
  const [isRegionId, setIsRegionId] = useState<number | null>(null);
  useEffect(() => {
    if (
      regions?.data &&
      regions.data.length > 0 &&
      typeof regions.data[0].id === "number"
    ) {
      setIsRegionId(regions.data[0].id);
    }
  }, [regions]);
  const { data: employeeList } = useGetEmployeeListQuery(
    isRegionId !== null && isRegionId !== undefined
      ? {
          keyword: debouncedEmployeeSearchText,
          township_id: isRegionId,
        }
      : skipToken,
  );
  const { data: cashReceiveLists } = useGetCashReceiveListQuery(
    isRegionId !== null && isRegionId !== undefined
      ? {
          page_no: currentPage,
          per_page: perPage,
          employee_id: employeeId ? employeeId : undefined,
          township_id: isRegionId,
          status: "to_remit",
          month: monthNumber,
          year: yearNumber,
        }
      : skipToken,
  );

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchText(value);
  };

  const handleEmployeeSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmployeeSearchText(value);
  };

  const handleRegionSelect = (region: string, id: number) => {
    setSelectedRegion(region);
    setIsRegionId(id);
    setIsDropdownOpen(false);
    setSearchText("");
  };

  const handleEmployeeSelect = (employee: string, id: number) => {
    setSelectedEmployee(employee);
    setEmployeeId(id);
    setIsEmployeeDropdown(false);
    setEmployeeSearchText("");
  };

  return (
    <div className="flex flex-col justify-center">
      <div className="flex items-center justify-between gap-3 px-3 py-3">
        <div className="w-full">
          <select
            onChange={(e) => {
              const selectedValue = (e.target as HTMLSelectElement).value;
              setCashtype(selectedValue);
              navigate(
                `/cashercollection?status=${selectedValue === "cashreceive" ? "cashreceive" : "cashremitted"}`,
              );
            }}
            value={cashtype}
            name="cash-collection"
            className="w-full cursor-pointer rounded-md border border-[#54C38A] px-4 py-2 focus:ring-0 focus:ring-[#54C38A] focus:outline-none"
          >
            <option value="cashreceive">Cash Receive</option>
            <option value="cashremitted">Cash Remitted</option>
          </select>
        </div>

        <div className="w-full">
          <div
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex cursor-pointer items-center justify-between rounded-md border border-[#54C38A] px-4 py-2 text-left text-[16px] text-black shadow-sm select-none focus:ring-0 focus:ring-[#54C38A] focus:outline-none"
          >
            {selectedRegion ||
              `${regions?.data[0]?.state?.state}, ${regions?.data[0]?.township}`}
            <div>
              <img src={dropdownIcon} alt="select region" />
            </div>
          </div>
          {isDropdownOpen && (
            <div className="absolute z-10 mt-1 rounded-md border-gray-300 bg-white shadow-lg">
              <div className="flex items-center border-b border-gray-300">
                <img src={search} alt="Search" className="ml-3 h-3 w-3" />

                <input
                  type="text"
                  value={searchText}
                  onChange={handleSearch}
                  placeholder="Search"
                  className="w-full border-gray-300 px-2 py-2 text-[16px] focus:outline-none"
                />
              </div>
              <ul className="max-h-40 overflow-y-auto">
                {regions?.data?.map((region, index: number) => (
                  <li
                    key={index}
                    onClick={() =>
                      handleRegionSelect(
                        `${region?.state?.state}, ${region.township}`,
                        region.id,
                      )
                    }
                    className="cursor-pointer px-4 py-2 hover:bg-gray-100"
                  >
                    {region?.state?.state + ", " + region.township}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="w-full">
          <div
            onClick={() => setIsEmployeeDropdown(!isEmployeeDropdown)}
            className="flex cursor-pointer items-center justify-between rounded-md border border-[#54C38A] px-4 py-2 text-left text-[16px] text-black shadow-sm select-none focus:ring-0 focus:ring-[#54C38A] focus:outline-none"
          >
            {selectedEmployee || " Employee"}
            <div>
              <img src={dropdownIcon} alt="select region" />
            </div>
          </div>
          {isEmployeeDropdown && (
            <div className="absolute z-10 mt-1 rounded-md border-gray-300 bg-white shadow-lg">
              <div className="flex items-center border-b border-gray-300">
                <img src={search} alt="Search" className="ml-3 h-3 w-3" />

                <input
                  type="text"
                  value={employeeSearchText}
                  onChange={handleEmployeeSearch}
                  placeholder="Search"
                  className="w-full border-gray-300 px-2 py-2 text-[16px] focus:outline-none"
                />
              </div>
              <ul className="max-h-40 overflow-y-auto">
                {employeeList?.data?.map((list, index: number) => (
                  <li
                    key={index}
                    onClick={() => handleEmployeeSelect(list?.name, list?.id)}
                    className="cursor-pointer px-4 py-2 hover:bg-gray-100"
                  >
                    {list?.name + " (" + list?.user_role?.name + ")"}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="relative w-full">
          <div
            className="flex w-full cursor-pointer items-center justify-between rounded-md border border-[#54C38A] px-4 py-2 select-none"
            onClick={() => setIsMonthYearDropdownOpen((prev) => !prev)}
          >
            <span>{selected}</span>
            <svg
              className={`ml-2 h-4 w-4 transition-transform ${isMonthYearDropdownOpen ? "rotate-180" : ""}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
          {isMonthYearDropdownOpen && (
            <ul
              className="absolute z-10 mt-1 max-h-48 w-full overflow-y-auto rounded-md border border-[#54C38A] bg-white shadow-lg"
              style={{ minWidth: "100%" }}
            >
              {monthYearOptions.map((option, index) => (
                <li
                  value={index}
                  key={option}
                  className={`cursor-pointer px-4 py-2 hover:bg-green-100 ${selected === option ? "bg-green-50 font-bold" : ""}`}
                  onClick={() => {
                    setSelected(option);
                    setIsMonthYearDropdownOpen(false);
                  }}
                >
                  {option}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Receive Table */}
      {cashtype === "cashreceive" && (
        <div className="mx-3 border-collapse overflow-x-auto rounded-md border border-gray-200 bg-[#FFFFFF]">
          <table className="w-full table-fixed overflow-auto">
            <thead>
              <tr className="bg-[#FBE9B8] text-left">
                <th className="w-16 border border-gray-300 p-3">No</th>
                <th className="w-2/6 border border-gray-300 p-3">Employee</th>
                <th className="w-2/6 border border-gray-300 p-3">Customer</th>
                <th className="w-1/6 border border-gray-300 p-3">Amount</th>
                <th className="w-1/6 border border-gray-300 p-3">Region</th>
                <th className="w-1/6 border border-gray-300 p-3">Date</th>
                <th className="w-1/6 border border-gray-300 p-3 text-center">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {cashReceiveLists?.data && cashReceiveLists?.data?.length > 0 ? (
                cashReceiveLists?.data?.map((cashReceiveList, index) => (
                  <tr
                    key={index}
                    className="hover:bg-(--sidebar-primary-foreground)"
                  >
                    <td className="border border-gray-300 p-3">
                      {(currentPage - 1) * perPage + index + 1}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {cashReceiveList?.name}
                      <div className="text-sm text-gray-500">
                        {/* {cashReceiveList?.customer_id?.name} */}
                      </div>
                    </td>
                    <td className="border border-gray-300 p-3">
                      {cashReceiveList?.customer_id?.name}
                      <div className="text-sm text-gray-500">
                        {cashReceiveList?.customer_id?.type_id?.name}
                      </div>
                    </td>
                    <td className="border border-gray-300 p-3">
                      {cashReceiveList?.amount}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {cashReceiveList?.township_id?.name}
                    </td>
                    <td className="border border-gray-300 p-3">
                      {cashReceiveList?.date}
                    </td>
                    <td className="border border-gray-300 text-center">
                      <Link
                        to={`/cashercollection/casherreceivedetails/${cashReceiveList?.id}`}
                        className="cursor-pointer text-(--color-info)"
                      >
                        detail
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="p-3 text-center text-gray-500">
                    No data available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          {/* Pagination */}
          {(cashReceiveLists?.total_page ?? 0) > 0 && (
            <Pagination
              currentPage={currentPage}
              totalPages={cashReceiveLists?.total_page ?? 0}
              perPage={perPage}
              totalItems={cashReceiveLists?.total_items ?? 0}
              onPageChange={(page) => setCurrentPage(page)}
              onPerPageChange={(perPage) => {
                setPerPage(perPage);
                setCurrentPage(1);
              }}
            />
          )}
        </div>
      )}

      {/* Remittance Table */}
      {cashtype === "cashremitted" && (
        <CasherRemittanceTable
          month={monthNumber}
          year={yearNumber}
          isRegionId={isRegionId !== null ? isRegionId : 0}
          employeeId={employeeId !== null ? employeeId : 0}
        />
      )}
    </div>
  );
};

export default CasherCollection;
