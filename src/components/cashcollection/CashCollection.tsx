// import edit from "../../assets/images/icon/pencil.svg";
// import info from "../../assets/images/icon/info.svg";
// import deleteIcon from "../../assets/images/icon/delete.svg";
import { useNavigate } from "react-router-dom";
import { useGetCashReceiveListQuery } from "@/services/endpoints/cashcollection.api";
import { useTownshipStore } from "@/store/useTownshipStore";
// const customersReceive = [
//   {
//     id: 1,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 2,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 3,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 4,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 5,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 6,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 7,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 8,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 9,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 10,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 11,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 12,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 13,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 14,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 15,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 16,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 17,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 18,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 19,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 20,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 21,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 22,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 23,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 24,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 25,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 26,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 27,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 28,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 29,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 30,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
//   {
//     id: 31,
//     name: "U Win Naing",
//     type: "Dealer",
//     amount: "50,000,000Ks",
//     date: "20.12.2025",
//     remark: "kbz pay-500,000 / Cash-500,00",
//   },
// ];

// Pagination settings
// const perPage = 5; // Number of items per page

const CashCollection = () => {
  // const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();
  const { checkInOuttownshipId } = useTownshipStore();

  const { data: customersReceive } = useGetCashReceiveListQuery({
    params: {
      township_id: checkInOuttownshipId,
    },
  });
  console.log("customersReceive", customersReceive);

  // const paginatedCustomers = customersReceive.slice(
  //   (currentPage - 1) * perPage,
  //   currentPage * perPage
  // );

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
          <button
            onClick={() => navigate("/work-item/cashcollectiondetails")}
            className="cursor-pointer rounded-md border border-[#54C38A] bg-[#00A651] px-4 py-2 text-white"
          >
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
              <th className="border border-gray-300 p-3">Customer</th>
              <th className="border border-gray-300 p-3">Total Amount</th>
              <th className="border border-gray-300 p-3">Date</th>
              <th className="border border-gray-300 p-3">Remark</th>
              <th className="border border-gray-300 p-3 text-center">Action</th>
            </tr>
          </thead>
          {/* <tbody>
            {customersReceive?.map((customer, index) => (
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
          </tbody> */}
        </table>
      </div>
    </div>
  );
};

export default CashCollection;
