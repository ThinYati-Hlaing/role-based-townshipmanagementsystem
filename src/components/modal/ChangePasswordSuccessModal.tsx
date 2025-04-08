import { X } from "lucide-react";
import sucessAlert from "../../assets/images/icon/success_alert.svg";

const ChangePasswordSuccessModal = () => {
  return (
    <div className=" flex justify-end items-end px-3 -mt-20">
      <div className=" flex flex-col w-[300px] bg-gray-300 p-2 rounded-md border-b-5 border-b-(--color-green-300)">
        <div className="flex  justify-between">
          <div className="flex items-center space-x-2">
            <img src={sucessAlert} alt="success" className="w-4 h-4" />
            <h6 className=" text-(--color-green-400) text-sm">Success</h6>
          </div>
          <div className="flex items-center">
            <button>
              <X className="w-5 h-5 text-gray-500 hover:text-black cursor-pointer" />
            </button>
          </div>
        </div>
        <div className=" ml-6 text-sm">
          <p>Your have successfully changed password</p>
        </div>
      </div>
    </div>
  );
};

export default ChangePasswordSuccessModal;
