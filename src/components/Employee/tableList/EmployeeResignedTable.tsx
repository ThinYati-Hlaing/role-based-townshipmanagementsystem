import { Link } from "react-router-dom";

type EmployeeResignedListResType = {
  EmployeeResignedLists: EmployeeResignedListType[] | undefined;
  activeTab: "Resigned";
};

const EmployeeResignedTable = ({
  EmployeeResignedLists,
  activeTab,
}: EmployeeResignedListResType) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse border border-gray-300 bg-[#FFFFFF] shadow-lg">
        <thead>
          <tr className="bg-[#FBE9B8] text-left">
            <th className="border border-gray-300 p-3 w-14">No</th>
            <th className="border border-gray-300 p-3 ">Name</th>
            <th className="border border-gray-300 p-3 ">Position</th>
            <th className="border border-gray-300 p-3 ">Contact</th>
            <th className="border border-gray-300 p-3">Resigned Date</th>
            <th className="border border-gray-300 p-3 text-center">Action</th>
          </tr>
        </thead>
        <tbody>
          {EmployeeResignedLists?.map((employeeList, index) => (
            <tr key={index} className="hover:bg-(--sidebar-primary-foreground)">
              <td className="border border-gray-300 p-3 items-start">
                {index + 1}
              </td>
              <td className="border border-gray-300 p-3">
                {employeeList?.employee}
              </td>
              <td className="border border-gray-300 p-3">
              </td>
              <td className="border border-gray-300 p-3">
                {employeeList?.phone}
              </td>
              <td className="border border-gray-300 p-3">
                {employeeList?.resigned_date}
              </td>
              <td className="border border-gray-300 text-center">
                <Link
                  to={`/employee-profile/${employeeList?.id}?status=${activeTab}`}
                  className="cursor-pointer text-(--color-info)"
                >
                  View Info
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeResignedTable;
