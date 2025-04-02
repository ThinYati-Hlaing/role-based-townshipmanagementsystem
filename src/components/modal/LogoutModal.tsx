import React from "react";
import logoutIcon from "../../assets/images/icon/logout.svg";
const LogoutModal = ({
  isLogoutOpen,
  onLogoutClose,
}: {
  isLogoutOpen: boolean;
  onLogoutClose: () => void;
}) => {
  return (
    <div>
      <div className="fixed inset-0 flex items-center justify-center z-40">
        <div className="bg-white border-l-4 border-[#E94242] px-5 py-3 w-[350px] rounded-lg shadow-lg z-40">
          <div className="flex  items-center space-x-4">
            <img src={logoutIcon} className="text-blue-600" />
            <h3 className="font-semibold">Logout</h3>
          </div>
          <p className="text-sm text-black mt-2">
            Are you sure you want to logout?
          </p>
          <div className="flex justify-between mt-4 space-x-4">
            <button
              onClick={onLogoutClose}
              className="px-2 py-2 w-1/2 border rounded-lg hover:bg-gray-100 shadow-md cursor-pointer"
            >
              Stay Sign In
            </button>
            <button className="px-2 py-2 w-1/2 bg-[#E94242] text-white shadow-md rounded-lg hover:bg-red-600 cursor-pointer">
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogoutModal;
