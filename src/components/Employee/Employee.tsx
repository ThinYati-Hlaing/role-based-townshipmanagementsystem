import search from "../../assets/images/icon/SearchIcon.svg";
import { useState } from "react";
import EmployeeResignedTable from "./tableList/EmployeeResignedTable";
import {
  useGetEmployeeListQuery,
  useGetEmployeeResignedListQuery,
} from "@/services/endpoints/employeeList.api";
import { useDebounce } from "@/hooks/useDebounce";
import AccordionWrapper from "../Accordion/AccordionWrapper";
import EmployeeInServiceTable from "./tableList/EmployeeInServiceTable";
import { useEmployeeAccordionIdStore } from "@/store/useEmployeeStore";
import { useLangStore } from "@/hooks/useLangStore";

const Employee = () => {
  const lang = useLangStore((state) => state.lang);
  const [searchText, setSearchText] = useState("");
  const [activeTab, setActiveTab] = useState<"In Service" | "Resigned">(
    "In Service",
  );

  const { setActiveAccordionId, activeAccordionId, clearActiveAccordionId } =
    useEmployeeAccordionIdStore();

  const debouncedSearchText = useDebounce(searchText, 300);

  const { data: employeeData } = useGetEmployeeListQuery({
    keyword: debouncedSearchText,
    lang,
  });

  console.log(employeeData, "employeeData");

  const { data: EmployeeResignedLists } = useGetEmployeeResignedListQuery({
    keyword: debouncedSearchText,
  });

  const regions = employeeData?.data.reduce(
    (
      acc: {
        id: number;
        name: string;
        state: string;
        employee: {
          id: number;
          name: string;
          position: string;
          phone: string;
        }[];
      }[],
      item,
    ) => {
      const existingTownship = acc.find((t) => t.id === item.township.id) as
        | {
            id: number;
            name: string;
            state: string;
            employee: {
              id: number;
              name: string;
              position: string;
              phone: string;
            }[];
          }
        | undefined;

      if (existingTownship) {
        existingTownship.employee.push({
          id: item.id,
          name: item.name,
          position: item.user_role.name,
          phone: item.phone,
        });
      } else {
        acc.push({
          id: item.township.id,
          name: item.township.name,
          state: item.state.name,
          employee: [
            {
              id: item.id,
              name: item.name,
              position: item.user_role.name,
              phone: item.phone,
            },
          ],
        });
      }
      return acc;
    },
    [],
  );

  const handleSearchEmployee = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(e.target.value);
  };

  const handleTabChange = (tab: "In Service" | "Resigned") => {
    setActiveTab(tab);
    setSearchText("");
  };

  const handleAccordionToggle = (id: number) => {
    if (activeAccordionId === id) {
      clearActiveAccordionId();
    } else {
      setActiveAccordionId(id);
    }
  };

  return (
    <div className="space-y-2 bg-white px-2 py-2">
      <h6 className="">Employee</h6>
      <div className="border-gray rounded-lg border">
        <div className="bg-[#FEF8E8] p-2">
          <div className="flex justify-between">
            <div className="flex space-x-2">
              <button
                className={`cursor-pointer rounded-md border bg-[#FFFFFF] px-2 py-2 text-[14px] ${
                  activeTab === "In Service"
                    ? "border-2 border-[#54C38A] text-black"
                    : "border-gray-300 text-gray-600 shadow-md"
                }`}
                onClick={() => handleTabChange("In Service")}
              >
                {`In Service (${employeeData?.data?.length})`}
              </button>
              <button
                className={`cursor-pointer rounded-md border bg-[#FFFFFF] px-2 py-2 text-[14px] ${
                  activeTab === "Resigned"
                    ? "border-2 border-[#54C38A] text-black"
                    : "border-gray-300 text-gray-600 shadow-md"
                }`}
                onClick={() => handleTabChange("Resigned")}
              >
                {`Resigned (${EmployeeResignedLists?.data?.length})`}
              </button>
            </div>
            <div className="mr-2 flex items-center rounded-md border-2 border-[#DDA718] bg-white">
              <img src={search} alt="Search" className="ml-3 h-4 w-4" />

              <input
                type="text"
                value={searchText}
                onChange={handleSearchEmployee}
                placeholder="Search"
                className="w-48 border-gray-300 px-2 py-1.5 text-sm focus:outline-none"
              />
            </div>
          </div>
        </div>
        <div className="space-y-4 bg-[#dddddd] px-3 py-2">
          {activeTab === "In Service" &&
            regions?.map((region, index) => (
              <AccordionWrapper
                title={region?.state + ", " + region.name}
                total={region?.employee?.length || 0}
                key={index}
                isOpen={activeAccordionId === region.id}
                onToggle={() => handleAccordionToggle(region.id)}
              >
                <EmployeeInServiceTable
                  regionId={region.id}
                  EmployeeLists={region?.employee || []}
                  activeTab={activeTab}
                />
              </AccordionWrapper>
            ))}
          {activeTab === "Resigned" && (
            <EmployeeResignedTable
              EmployeeResignedLists={EmployeeResignedLists?.data}
              activeTab={activeTab}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Employee;
