import selectRegion from "../../assets/images/icon/dashboardImg.svg";
import search from "../../assets/images/icon/search.svg";
import dropdownIcon from "../../assets/images/icon/headerdropdown.svg";
// import edit from "../../../../assets/images/icon/pencil.svg";
// import info from "../../../../assets/images/icon/info.svg";
// import deleteIcon from "../../../../assets/images/icon/delete.svg";
import { useState } from "react";
import CashReceive from "../cashcollection/CashReceive";
import Menubar from "../../../src/layout/sidebar/Menubar";
import { useGetTownshipsQuery } from "../../services/endpoints/township.api";
import { useDebounce } from "@/hooks/useDebounce";

const WorkItems = () => {
  // const param = {
  //   lang: "my",
  //   page_no: 2,
  //   per_page: "",
  //   keyword: "Bogale",
  // };
  const [searchText, setSearchText] = useState("");
  const debouncedSearchText = useDebounce(searchText, 300);
  const { data: regions } = useGetTownshipsQuery({
    keyword: debouncedSearchText,
  });
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState("Select Region");

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchText(value);
  };

  const handleRegionSelect = (region: string) => {
    setSelectedRegion(region); // Update the selected region
    setIsDropdownOpen(false); // Close the dropdown
    setSearchText(""); // Clear the search text
  };

  return (
    <div className="flex-1 bg-(--color-white)">
      <div className="flex gap-4 p-3">
        <label className="flex items-center justify-center text-[18px] font-[400] text-gray-700">
          Region:
        </label>
        <div className="">
          <div className="flex w-[350px] cursor-pointer items-center justify-between rounded-md border border-[#54C38A] px-4 py-2 text-left text-[16px] text-black shadow-sm focus:ring-0 focus:ring-[#54C38A] focus:outline-none">
            {selectedRegion}
            <div onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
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
                        region?.state?.state + ", " + region.township,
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
      </div>
      <Menubar />
      {/* No Data Image */}
      {/* <div className="flex flex-col items-center justify-center">
        <img src={selectRegion} alt="No Data" className="w-[580px] " />
        <p className="text-[#888888] font-[500] text-[20px]">
          Please select the region
        </p>
      </div> */}
      <CashReceive />
    </div>
  );
};

export default WorkItems;
