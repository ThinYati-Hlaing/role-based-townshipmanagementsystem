import edit from "../../../assets/images/icon/pencil.svg";
import info from "../../../assets/images/icon/info.svg";
import deleteIcon from "../../../assets/images/icon/delete.svg";
import { useNavigate } from "react-router-dom";

const CashReceivedTable = () => {
  const navigate = useNavigate();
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
  ];

  return (
    <div className="overflow-x-auto px-3">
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
        <tbody>
          {customersReceive?.map((customer, index) => (
            <tr key={index} className="hover:bg-(--sidebar-primary-foreground)">
              <td className="border border-gray-300 p-3">{customer.id}</td>
              <td className="border border-gray-300 p-3">
                {customer.name}
                <div className="text-gray-500">{customer.type}</div>
              </td>
              <td className="border border-gray-300 p-3">{customer.amount}</td>
              <td className="border border-gray-300 p-3">{customer.date}</td>
              <td className="border border-gray-300 p-3">{customer.remark}</td>
              <td className="border border-gray-300 justify-center items-center text-center">
                <button
                  onClick={() => navigate("/work-item/cashreceive")}
                  className="mx-2 cursor-pointer justify-center items-center"
                >
                  <img src={edit} alt="Edit" />
                </button>
                <button
                  onClick={() =>
                    navigate("/work-item/cashreceivedetails/:cashreceiveId")
                  }
                  className="cursor-pointer items-center"
                >
                  <img src={info} alt="Info" />
                </button>
                <button className="mx-2 cursor-pointer items-center">
                  <img src={deleteIcon} alt="Delete" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CashReceivedTable;
