import search from "../../assets/images/icon/SearchIcon.svg";
import { useEffect, useState } from "react";
import EmployeeResignedTable from "./tableList/EmployeeResignedTable";
import {
  useGetEmployeeListQuery,
  useGetEmployeeResignedListQuery,
} from "@/services/endpoints/employeeList.api";
import { useDebounce } from "@/hooks/useDebounce";
import AccordionWrapper from "../Accordion/AccordionWrapper";
import EmployeeInServiceTable from "./tableList/EmployeeInServiceTable";
import { useEmployeeAccordionIdStore } from "@/store/useEmployeeStore";

const Employee = () => {
  const [searchText, setSearchText] = useState("");
  const [activeTab, setActiveTab] = useState<"InService" | "Resigned">(
    "InService"
  );

  // const [activeAccordionId, setActiveAccordionId] = useState<number | null>(
  //   null
  // );

  const { setActiveAccordionId, activeAccordionId, clearActiveAccordionId } =
    useEmployeeAccordionIdStore();

  const debouncedSearchText = useDebounce(searchText, 300);

  const { data: employeeData } = useGetEmployeeListQuery({
    keyword: debouncedSearchText,
  });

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
      item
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
    []
  );

  console.log(regions, "groupByTownships");

  const handleSearchEmployee = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(e.target.value);
  };

  const handleTabChange = (tab: "InService" | "Resigned") => {
    setActiveTab(tab);
    setSearchText("");
  };

  const handleAccordionToggle = (id: number) => {
    if (activeAccordionId === id) {
      clearActiveAccordionId();
    } else {
      setActiveAccordionId(id);
    }
    console.log("id", id);
  };

  // useEffect(() => {
  //   return () => {
  //     clearActiveAccordionId();
  //   };
  // });

  return (
    <div className="py-2 px-2 space-y-2 bg-white">
      <h6 className="">Employee</h6>
      <div className=" ">
        <div className=" bg-[#FEF8E8] p-2 ">
          <div className="flex justify-between">
            <div className="flex space-x-2">
              <button
                className={`border rounded-md px-2 py-2 bg-[#FFFFFF] text-[14px] cursor-pointer ${
                  activeTab === "InService"
                    ? "border-[#54C38A] border-2 text-black"
                    : "border-gray-300  text-gray-600 shadow-md"
                }`}
                onClick={() => handleTabChange("InService")}
              >
                {`In Service (${employeeData?.data?.length})`}
              </button>
              <button
                className={`border rounded-md px-2 py-2 bg-[#FFFFFF] text-[14px] cursor-pointer ${
                  activeTab === "Resigned"
                    ? "border-[#54C38A] border-2 text-black"
                    : "border-gray-300 text-gray-600 shadow-md"
                }`}
                onClick={() => handleTabChange("Resigned")}
              >
                {`Resigned (${EmployeeResignedLists?.data?.length})`}
              </button>
            </div>
            <div className="flex items-center bg-white border-2 border-[#DDA718] rounded-md mr-2 ">
              <img src={search} alt="Search" className="ml-3 h-4 w-4 " />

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
        <div className="bg-[#dddddd] px-3 py-2 space-y-4">
          {activeTab === "InService" &&
            regions?.map((region, index) => (
              <AccordionWrapper
                title={region?.state + ", " + region.name}
                total={region?.employee?.length || 0}
                key={index}
                isOpen={activeAccordionId === region.id}
                onToggle={() => handleAccordionToggle(region.id)}
              >
                <EmployeeInServiceTable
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
