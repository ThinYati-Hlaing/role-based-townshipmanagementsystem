import selectRegion from "../../assets/images/icon/dashboardImg.svg";
import search from "../../assets/images/icon/search.svg";
import dropdownIcon from "../../assets/images/icon/headerdropdown.svg";
// import edit from "../../../../assets/images/icon/pencil.svg";
// import info from "../../../../assets/images/icon/info.svg";
// import deleteIcon from "../../../../assets/images/icon/delete.svg";
import { useState } from "react";
import CashReceive from "../cashcollection/CashReceive";
import Menubar from "../../../src/layout/sidebar/Menubar";
import { useGetTownshipQuery } from "../../services/endpoints/township.api";

// const regions = [
//   "Mandalay, Amarapura",
//   "Mandalay, Pyin Oo Lwin",
//   "Mandalay, Sagaing",
// ];

const WorkItems = () => {
  const { data: regions } = useGetTownshipQuery([]);
  console.log("regions", regions);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [filteredRegions, setFilteredRegions] = useState(regions);
  const [selectedRegion, setSelectedRegion] = useState("Select Region");

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchText(value);
    setFilteredRegions(
      regions.filter((region: string) =>
        region.toLowerCase().includes(value.toLowerCase()),
      ),
    );
  };

  const handleRegionSelect = (region: string) => {
    setSelectedRegion(region); // Update the selected region
    setIsDropdownOpen(false); // Close the dropdown
    setSearchText(""); // Clear the search text
    setFilteredRegions(regions); // Reset the filtered regions
  };

  return (
    <div className="flex-1 bg-gray-100">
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
                {filteredRegions?.data?.township?.map(
                  (region: string, index: number) => (
                    console.log("region", region),
                    (
                      <li
                        key={index}
                        onClick={() => handleRegionSelect(region)}
                        className="cursor-pointer px-4 py-2 hover:bg-gray-100"
                      >
                        {region}
                      </li>
                    )
                  ),
                )}
              </ul>
            </div>
          )}
        </div>
      </div>
      <Menubar />
      {/* <div className="flex space-x-2 p-2 rounded-lg">
        {navItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-2 px-2 py-2 rounded-lg bg-[#E6F6EE] text-green-700 text-[16px] font-[500]
       hover:bg-[#8AD6AF] transition duration-200 ${
         isActive ? "bg-green-300 text-white" : "bg-green-50"
       }`
            }
          >
            <img src={item.icon} alt={item.name} className="" />
            {item.name}
          </NavLink>
        ))}
      </div> */}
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
