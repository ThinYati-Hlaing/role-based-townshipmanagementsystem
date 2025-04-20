import { Link } from "react-router-dom";

// interface Employee {
//   id: number;
//   name: string;
//   position: string;
//   contact: string;
//   action: string;
// }

interface EmployeeInServiceTableProps {
  EmployeeLists: EmployeeListType[];
}

const EmployeeInServiceTable = ({
  EmployeeLists,
}: EmployeeInServiceTableProps) => {
  return (
    <div className="overflow-x-auto ">
      <table className="w-full border-collapse border border-gray-300 bg-[#FFFFFF] shadow-lg">
        <thead>
          <tr className="bg-[#FBE9B8] text-left">
            <th className="border border-gray-300 p-3 w-16">No</th>
            <th className="border border-gray-300 p-3 w-1/4">Name</th>
            <th className="border border-gray-300 p-3 w-1/4">Position</th>
            <th className="border border-gray-300 p-3 w-1/4">Contact</th>
            <th className="border border-gray-300 p-3 text-center">Action</th>
          </tr>
        </thead>
        <tbody>
          {EmployeeLists?.map((employeeList, index) => (
            <tr key={index} className="hover:bg-(--sidebar-primary-foreground)">
              <td className="border border-gray-300 p-3 items-start">
                {index + 1}
              </td>
              <td className="border border-gray-300 p-3">
                {employeeList?.name}
              </td>
              <td className="border border-gray-300 p-3">
                {employeeList?.user_role?.name}
              </td>
              <td className="border border-gray-300 p-3">
                {employeeList?.phone}
              </td>
              <td className="border border-gray-300 text-center">
                <Link
                  to={`/employee-profile/${employeeList?.id}`}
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

export default EmployeeInServiceTable;
