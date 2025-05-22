import { useDebounce } from "@/hooks/useDebounce";
import { useGetTownshipsQuery } from "@/services/endpoints/township.api";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import dropdownIcon from "../../assets/images/icon/headerdropdown.svg";
import search from "../../assets/images/icon/search.svg";
import { useTownshipStore } from "@/store/useTownshipStore";
import { useGetEmployeeListQuery } from "@/services/endpoints/employeeList.api";

const CasherCollection = () => {
  const navigate = useNavigate();
  const [cashtype, setCashtype] = useState<string>("cashreceive");
  const [searchText, setSearchText] = useState("");
  const [employeeSearchText, setEmployeeSearchText] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isEmployeeDropdown, setIsEmployeeDropdown] = useState(false);
  const debouncedSearchText = useDebounce(searchText, 300);
  const { checkInOuttownshipId } = useTownshipStore();
  const { data: regions } = useGetTownshipsQuery({
    keyword: debouncedSearchText,
  });

  const { data: employeeList } = useGetEmployeeListQuery({
    keyword: searchText,
    township_id: checkInOuttownshipId,
    per_page: 99999,
  });
  console.log("employeeList", employeeList);
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchText(value);
  };

  const handleEmployeeSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmployeeSearchText(value);
  };

  const { setCheckInOutTownshipId, setSelectedRegion, selectedRegion } =
    useTownshipStore();

  const handleRegionSelect = (region: string, id: number) => {
    setSelectedRegion(region); // Update the selected region
    setIsDropdownOpen(false); // Close the dropdown
    setSearchText(""); // Clear the search text
    setCheckInOutTownshipId(id); // Set the township ID in the store
    // if (onRegionSelect) {
    //   onRegionSelect(region);
  };

  // const handleEmployeeSelect = () => {};

  return (
    <div className="flex  items-center">
      <div className="flex items-center">
        <select
          onChange={(e) => {
            const selectedValue = (e.target as HTMLSelectElement).value;
            setCashtype(selectedValue);
            navigate(
              `/cashcollection?status=${selectedValue === "cashreceive" ? "receive" : "remitted"}`
            );
          }}
          value={cashtype}
          name="cash-collection"
          className="w-[250px] cursor-pointer rounded-md border border-[#54C38A] px-4  py-2 focus:ring-0 focus:ring-[#54C38A] focus:outline-none"
        >
          <option value="cashreceive">Cash Receive</option>
          <option value="cashremitted">Cash Remitted</option>
        </select>
      </div>

      <div className="">
        <div
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="flex w-[350px] cursor-pointer items-center justify-between rounded-md border border-[#54C38A] px-4 py-2 text-left text-[16px] text-black shadow-sm focus:ring-0 focus:ring-[#54C38A] focus:outline-none"
        >
          {selectedRegion || "Select Region"}
          <div>
            <img src={dropdownIcon} alt="select region" />
          </div>
        </div>
        {isDropdownOpen && (
          <div className="absolute z-10 mt-1 w-[350px] rounded-md border-gray-300 bg-white shadow-lg">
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
                      region.id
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

      <div className="">
        <div
          onClick={() => setIsEmployeeDropdown(!isEmployeeDropdown)}
          className="flex w-[350px] cursor-pointer items-center justify-between rounded-md border border-[#54C38A] px-4 py-2 text-left text-[16px] text-black shadow-sm focus:ring-0 focus:ring-[#54C38A] focus:outline-none"
        >
          {selectedRegion || "Select Region"}
          <div>
            <img src={dropdownIcon} alt="select region" />
          </div>
        </div>
        {isEmployeeDropdown && (
          <div className="absolute z-10 mt-1 w-[350px] rounded-md border-gray-300 bg-white shadow-lg">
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
                  onClick={() => handleRegionSelect(list?.name, list?.id)}
                  className="cursor-pointer px-4 py-2 hover:bg-gray-100"
                >
                  {list?.name + " (" + list?.user_role?.name + ")"}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default CasherCollection;
