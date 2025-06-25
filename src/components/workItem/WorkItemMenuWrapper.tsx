import Menubar from "@/layout/sidebar/Menubar";
import search from "../../assets/images/icon/search.svg";
import dropdownIcon from "../../assets/images/icon/headerdropdown.svg";
import { useEffect, useState } from "react";
import {
  useGetTownshipsDetailQuery,
  useGetTownshipsQuery,
} from "../../services/endpoints/township.api";
import { useDebounce } from "@/hooks/useDebounce";
import { useTownshipStore } from "@/store/useTownshipStore";
import { useLangStore } from "@/hooks/useLangStore";
import { useSearchParams } from "react-router-dom";
import useTranslation from "@/hooks/useTranslation";

const WorkItemMenuWrapper = ({
  children,
  onRegionSelect,
}: {
  children: React.ReactNode;
  onRegionSelect?: (region: string | null) => void;
}) => {
  const lang = useLangStore((state) => state.lang);
  const { t } = useTranslation();
  const [searchText, setSearchText] = useState("");
  const debouncedSearchText = useDebounce(searchText, 300);
  const { data: regions } = useGetTownshipsQuery({
    keyword: debouncedSearchText,
    lang,
  });

  console.log("regions", regions);
  const {
    setCheckInOutTownshipId,
    checkInOuttownshipId,
    setSelectedRegion,
    selectedRegion,
  } = useTownshipStore();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  // const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [searchParams] = useSearchParams();

  const regionId = searchParams.get("region");
  const { data: updateStatus } = useGetTownshipsDetailQuery(
    {
      id: checkInOuttownshipId,
      lang,
    },
    {
      skip: !checkInOuttownshipId || !lang,
    },
  );

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchText(value);
  };

  // useEffect(() => {
  //   if (!checkInOuttownshipId && regions?.data && regions.data.length > 0) {
  //     setCheckInOutTownshipId(regions.data[0].id);
  //   }
  // });
  // useEffect(() => {
  //   If no regionId in URL and no region selected, set the first region as default
  //   if (
  //     !regionId &&
  //     regions?.data &&
  //     regions.data.length > 0 &&
  //     !selectedRegion &&
  //     !checkInOuttownshipId
  //   ) {
  //     const firstRegion = regions.data[0];
  //     setSelectedRegion(`${firstRegion.state.state}, ${firstRegion.township}`);
  //     setCheckInOutTownshipId(firstRegion.id);
  //   }
  // }, [
  //   regionId,
  //   regions,
  //   selectedRegion,
  //   setSelectedRegion,
  //   setCheckInOutTownshipId,
  //   checkInOuttownshipId,
  // ]);

  useEffect(() => {
    if (regionId && regions?.data) {
      const selectedRegionData = regions.data.find(
        (region) => region.id === Number(regionId),
      );
      if (selectedRegionData) {
        setSelectedRegion(
          `${selectedRegionData.state.state}, ${selectedRegionData.township}`,
        );
        setCheckInOutTownshipId(selectedRegionData.id);
      }
    }
  }, [regionId, regions, setSelectedRegion, setCheckInOutTownshipId]);

  const handleRegionSelect = (region: string, id: number) => {
    setSelectedRegion(region); // Update the selected region
    setIsDropdownOpen(false); // Close the dropdown
    setSearchText(""); // Clear the search text
    setCheckInOutTownshipId(id); // Set the township ID in the store
    if (onRegionSelect) {
      onRegionSelect(region); // Call the onRegionSelect function if provided
    }
  };

  return (
    <>
      <div className="flex-1 bg-(--color-white)">
        <div className="flex gap-4 p-3">
          <label className="flex items-center justify-center text-[18px] font-[400] text-gray-700">
            Region:
          </label>
          <div className="">
            <div
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex w-[350px] cursor-pointer items-center justify-between rounded-md border border-[#54C38A] px-4 py-2 text-left text-[16px] text-black shadow-sm focus:ring-0 focus:ring-[#54C38A] focus:outline-none"
            >
              {selectedRegion || t("Select Region")}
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
        </div>
        {selectedRegion && updateStatus && (
          <Menubar updateStatus={updateStatus} />
        )}
      </div>
      {children}
    </>
  );
};

export default WorkItemMenuWrapper;
