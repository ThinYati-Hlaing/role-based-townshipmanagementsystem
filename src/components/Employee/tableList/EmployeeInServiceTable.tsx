import { useState } from "react";
import { Link } from "react-router-dom";

interface EmployeeInServiceDetailsType {
  id: number;
  name: string;
  position: string;
  phone: string;
}

interface EmployeeInServiceTableProps {
  EmployeeLists: EmployeeInServiceDetailsType[];
  activeTab: "In Service";
  regionId: number;
}

const EmployeeInServiceTable = ({
  EmployeeLists,
  activeTab,
  regionId,
}: EmployeeInServiceTableProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  // Pagination logic
  const totalItems = EmployeeLists.length;
  const totalPages = Math.ceil(totalItems / perPage);
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);
  const perPageOptions = [5, 10, 20, 50];

  const indexOfLastItem = currentPage * perPage;
  const indexOfFirstItem = indexOfLastItem - perPage;
  const currentItems = EmployeeLists.slice(indexOfFirstItem, indexOfLastItem);
  console.log(currentItems, "current items");

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse border border-gray-300 bg-[#FFFFFF] shadow-lg">
        <thead>
          <tr className="bg-[#FBE9B8] text-left">
            <th className="w-16 border border-gray-300 p-3">No</th>
            <th className="w-1/4 border border-gray-300 p-3">Name</th>
            <th className="w-1/4 border border-gray-300 p-3">Position</th>
            <th className="w-1/4 border border-gray-300 p-3">Contact</th>
            <th className="border border-gray-300 p-3 text-center">Action</th>
          </tr>
        </thead>
        <tbody>
          {currentItems.map((employeeList, index) => (
            <tr
              key={employeeList.id}
              className="hover:bg-(--sidebar-primary-foreground)"
            >
              <td className="items-start border border-gray-300 p-3">
                {(currentPage - 1) * perPage + index + 1}
              </td>
              <td className="border border-gray-300 p-3">
                {employeeList?.name}
              </td>
              <td className="border border-gray-300 p-3">
                {employeeList?.position}
              </td>
              <td className="border border-gray-300 p-3">
                {employeeList?.phone}
              </td>
              <td className="border border-gray-300 text-center">
                <Link
                  to={`/employee-profile/${employeeList?.id}?region=${regionId}&status=${activeTab}`}
                  className="cursor-pointer text-(--color-info)"
                >
                  View Info
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* Pagination UI */}
      {totalPages > 1 && (
        <div className="mt-6 flex flex-wrap items-center justify-end gap-4 px-2 sm:px-4">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <select
              className="cursor-pointer rounded border border-gray-100 px-2 py-2 text-sm focus:outline-none"
              value={perPage}
              onChange={(e) => {
                setPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
            >
              {perPageOptions.map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>
            <span>Entries per page</span>
          </div>
          <div className="flex items-center space-x-1">
            <button
              onClick={() => setCurrentPage(Math.max(currentPage - 1, 1))}
              disabled={currentPage === 1}
              className="cursor-pointer rounded border border-gray-100 px-3 py-1 text-gray-800 disabled:bg-[color:var(--color-neutral-2)] disabled:text-white"
            >
              {"<"}
            </button>
            {pageNumbers.map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`cursor-pointer rounded border px-3 py-1 ${
                  page === currentPage
                    ? "border-blue-300 font-bold text-blue-300"
                    : "border-[color:var(--color-neutral-2)] text-[color:var(--color-neutral-2)]"
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() =>
                setCurrentPage(Math.min(currentPage + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              className="cursor-pointer rounded border border-gray-100 px-3 py-1 text-gray-800 disabled:bg-[color:var(--color-neutral-2)] disabled:text-white"
            >
              {">"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeInServiceTable;
