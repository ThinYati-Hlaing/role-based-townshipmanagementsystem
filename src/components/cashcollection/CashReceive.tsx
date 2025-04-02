import { useState } from "react";
import edit from "../../../assets/images/icon/pencil.svg";
import info from "../../../assets/images/icon/info.svg";
import deleteIcon from "../../../assets/images/icon/delete.svg";
import Pagination from "../../pagination/Pagination";
const customersReceive = [
  {
    id: 1,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 2,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 3,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 4,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 5,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 6,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 7,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 8,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 9,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 10,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 11,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 12,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 13,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 14,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 15,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 16,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 17,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 18,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 19,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 20,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 21,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 22,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 23,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 24,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 25,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 26,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 27,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 28,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 29,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 30,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
  {
    id: 31,
    name: "U Win Naing",
    type: "Dealer",
    amount: "50,000,000Ks",
    date: "20.12.2025",
    remark: "kbz pay-500,000 / Cash-500,00",
  },
];

// Pagination settings
const perPage = 5; // Number of items per page

const CashReceive = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const paginatedCustomers = customersReceive.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  return (
    <div className="flex flex-col justify-center">
      {/* Header */}
      <div className="flex justify-between p-2">
        <div className="flex items-center">
          <select
            name="cash-collection"
            className="w-[250px] border border-[#54C38A] rounded-md px-4 py-2 cursor-pointer focus:outline-none focus:ring-0 focus:ring-[#54C38A]"
          >
            <option value="1">Cash Receive</option>
            <option value="2">Cash Remitted</option>
          </select>
        </div>
        <div className="px-2">
          <button className="bg-[#00A651] border border-[#54C38A] rounded-md text-white px-4 py-2 cursor-pointer">
            Create
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300 shadow-lg bg-[#FFFFFF]">
          <thead>
            <tr className="bg-[#FBE9B8] text-left">
              <th className="p-3 border border-gray-300">No</th>
              <th className="p-3 border border-gray-300">Customer</th>
              <th className="p-3 border border-gray-300">Total Amount</th>
              <th className="p-3 border border-gray-300">Date</th>
              <th className="p-3 border border-gray-300">Remark</th>
              <th className="p-3 border border-gray-300 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {paginatedCustomers.map((customer, index) => (
              <tr key={index} className="hover:bg-gray-100">
                <td className="p-3 border border-gray-300">{customer.id}</td>
                <td className="p-3 border border-gray-300">
                  {customer.name}
                  <div className="text-gray-500">{customer.type}</div>
                </td>
                <td className="p-3 border border-gray-300">
                  {customer.amount}
                </td>
                <td className="p-3 border border-gray-300">{customer.date}</td>
                <td className="p-3 border border-gray-300">
                  {customer.remark}
                </td>
                <td className="border border-gray-300 text-center">
                  <button className="mx-2 cursor-pointer">
                    <img src={edit} alt="Edit" />
                  </button>
                  <button className="cursor-pointer">
                    <img src={info} alt="Info" />
                  </button>
                  <button className="mx-2 cursor-pointer">
                    <img src={deleteIcon} alt="Delete" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={6}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default CashReceive;
