import { useNavigate } from "react-router-dom";
import localIcon from "../../assets/index";

export default function CreateCustomer() {
  const navigate = useNavigate();
  return (
    <div>
      <div className="flex flex-row items-center justify-start gap-4 p-4">
        <img
          src={localIcon.back}
          onClick={() => navigate(`/customers`)}
          className="cursor-pointer"
        />
        <span>Customer Create</span>
      </div>
    </div>
  );
}
