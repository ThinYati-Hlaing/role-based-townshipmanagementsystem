import AccordionWrapper from "../Accordion/AccordionWrapper";
import search from "../../assets/images/icon/search.svg";
import { useState } from "react";
import { Link } from "react-router-dom";

const Employee = () => {
  const [searchText, setSearchText] = useState("");

  const handleSearchEmployee = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(e.target.value);
  };

  const EmployeeLists = [
    {
      id: 1,
      name: "Name",
      position: "Employee",
      contact: "09888777444",
      action: "View Info",
    },
    {
      id: 2,
      name: "Name",
      position: "Employee",
      contact: "09888777444",
      action: "View Info",
    },
    {
      id: 3,
      name: "Name",
      position: "Employee",
      contact: "09888777444",
      action: "View Info",
    },
  ];

  return (
    <div className="py-2 px-2 space-y-2 bg-white">
      <h6 className="">Employee</h6>
      <div className=" ">
        <div className=" bg-[#FEF8E8] p-2 ">
          <div className="flex justify-between">
            <div className="flex space-x-2">
              <button className="border border-[#54C38A] bg-white rounded-md px-2 py-2 text-[14px] cursor-pointer">
                In Service (600)
              </button>
              <button className="border border-gray-300 bg-white rounded-md px-2 py-2 text-[14px] cursor-pointer">
                Resigned (100){" "}
              </button>
            </div>
            <div className="flex items-center bg-white border-2 border-[#DDA718] rounded-md mr-2 ">
              <img src={search} alt="Search" className="ml-3 h-4 w-4 " />

              <input
                type="text"
                value={searchText}
                onChange={handleSearchEmployee}
                placeholder="Search"
                className="w-full border-gray-300 px-2 py-1.5 text-sm focus:outline-none"
              />
            </div>
          </div>
        </div>
        <div className="bg-[#dddddd] px-3 py-2 space-y-4">
          <AccordionWrapper title="All Employee">
            <div className="overflow-x-auto ">
              <table className="w-full border-collapse border border-gray-300 bg-[#FFFFFF] shadow-lg">
                <thead>
                  <tr className="bg-[#FBE9B8] text-left">
                    <th className="border border-gray-300 p-3 w-16">No</th>
                    <th className="border border-gray-300 p-3 w-1/4">Name</th>
                    <th className="border border-gray-300 p-3 w-1/4">
                      Position
                    </th>
                    <th className="border border-gray-300 p-3 w-1/4">
                      Contact
                    </th>
                    <th className="border border-gray-300 p-3 text-center">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {EmployeeLists.map((employeeList, index) => (
                    <tr
                      key={index}
                      className="hover:bg-(--sidebar-primary-foreground)"
                    >
                      <td className="border border-gray-300 p-3 items-start">
                        {employeeList.id}
                      </td>
                      <td className="border border-gray-300 p-3">
                        {employeeList.name}
                        {/* <div className="text-gray-500">{pendingreq.type}</div> */}
                      </td>
                      <td className="border border-gray-300 p-3">
                        {employeeList.position}
                      </td>
                      <td className="border border-gray-300 p-3">
                        {employeeList.contact}
                      </td>
                      {/* <td className="border border-gray-300 p-3">
                        {employeeList.action}
                      </td> */}
                      <td className="border border-gray-300 text-center">
                        <Link
                          to={""}
                          className="cursor-pointer text-(--color-info)"
                        >
                          {employeeList.action}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AccordionWrapper>
          <AccordionWrapper title="All Employee">
            <div className="overflow-x-auto ">
              <table className="w-full border-collapse border border-gray-300 bg-[#FFFFFF] shadow-lg">
                <thead>
                  <tr className="bg-[#FBE9B8] text-left">
                    <th className="border border-gray-300 p-3 w-16">No</th>
                    <th className="border border-gray-300 p-3 w-1/4">Name</th>
                    <th className="border border-gray-300 p-3 w-1/4">
                      Position
                    </th>
                    <th className="border border-gray-300 p-3 w-1/4">
                      Contact
                    </th>
                    <th className="border border-gray-300 p-3 text-center">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {EmployeeLists.map((employeeList, index) => (
                    <tr
                      key={index}
                      className="hover:bg-(--sidebar-primary-foreground)"
                    >
                      <td className="border border-gray-300 p-3 items-start">
                        {employeeList.id}
                      </td>
                      <td className="border border-gray-300 p-3">
                        {employeeList.name}
                        {/* <div className="text-gray-500">{pendingreq.type}</div> */}
                      </td>
                      <td className="border border-gray-300 p-3">
                        {employeeList.position}
                      </td>
                      <td className="border border-gray-300 p-3">
                        {employeeList.contact}
                      </td>
                      {/* <td className="border border-gray-300 p-3">
                        {employeeList.action}
                      </td> */}
                      <td className="border border-gray-300 text-center">
                        <Link
                          to={""}
                          className="cursor-pointer text-(--color-info)"
                        >
                          {employeeList.action}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AccordionWrapper>
        </div>
      </div>
    </div>
  );
};

export default Employee;
