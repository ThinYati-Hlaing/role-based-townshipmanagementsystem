import { Link } from "react-router-dom";

interface Employee {
  id: number;
  name: string;
  position: string;
  contact: string;
  resignedDate: string;
  action: string;
}

interface EmployeeResignedTableProps {
  EmployeeResignedLists: Employee[];
}

const EmployeeResignedTable = ({
  EmployeeResignedLists,
}: EmployeeResignedTableProps) => {
  return (
    <div className="overflow-x-auto ">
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
          {EmployeeResignedLists.map((employeeList, index) => (
            <tr key={index} className="hover:bg-(--sidebar-primary-foreground)">
              <td className="border border-gray-300 p-3 items-start">
                {employeeList.id}
              </td>
              <td className="border border-gray-300 p-3">
                {employeeList.name}
              </td>
              <td className="border border-gray-300 p-3">
                {employeeList.position}
              </td>
              <td className="border border-gray-300 p-3">
                {employeeList.contact}
              </td>
              <td className="border border-gray-300 p-3">
                {employeeList.resignedDate}
              </td>
              <td className="border border-gray-300 text-center">
                <Link
                  to={"/employee-profile"}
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
  );
};

export default EmployeeResignedTable;
