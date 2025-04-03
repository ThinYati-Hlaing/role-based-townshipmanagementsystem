import { Link } from "react-router-dom";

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
];

const CheckInOutApproval = () => {
  return (
    <div className="flex flex-col justify-center">
      {/* Header */}
      <div className="flex justify-between p-2">
        <div className="flex items-center">
          <select
            name="cash-collection"
            className="w-[250px] cursor-pointer rounded-md border border-[#54C38A] px-4 py-2 focus:ring-0 focus:ring-[#54C38A] focus:outline-none"
          >
            <option value="1">Cash Receive</option>
            <option value="2">Cash Remitted</option>
          </select>
        </div>
        <div className="px-2">
          <button className="cursor-pointer rounded-md border border-[#54C38A] bg-[#00A651] px-4 py-2 text-white">
            Create
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300 bg-[#FFFFFF] shadow-lg">
          <thead>
            <tr className="bg-[#FBE9B8] text-left">
              <th className="border border-gray-300 p-3">No</th>
              <th className="border border-gray-300 p-3">Name</th>
              <th className="border border-gray-300 p-3">Customer</th>
              <th className="border border-gray-300 p-3">Type</th>
              <th className="border border-gray-300 p-3">Date & Time</th>
              <th className="border border-gray-300 p-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {customersReceive.map((customer, index) => (
              <tr
                key={index}
                className="hover:bg-(--sidebar-primary-foreground)"
              >
                <td className="border border-gray-300 p-3">{customer.id}</td>
                <td className="border border-gray-300 p-3">
                  {customer.name}
                  <div className="text-gray-500">{customer.type}</div>
                </td>
                <td className="border border-gray-300 p-3">
                  {customer.amount}
                </td>
                <td className="border border-gray-300 p-3">{customer.date}</td>
                <td className="border border-gray-300 p-3">
                  {customer.remark}
                </td>
                <td className="border border-gray-300 text-center">
                  <Link
                    to="/checkapprovaldetails"
                    className="cursor-pointer text-(--color-info)"
                  >
                    detail
                  </Link>
                  {/* <button className="cursor-pointer">
                    <img src={info} alt="Info" />
                  </button>
                  <button className="mx-2 cursor-pointer">
                    <img src={deleteIcon} alt="Delete" />
                  </button> */}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CheckInOutApproval;
