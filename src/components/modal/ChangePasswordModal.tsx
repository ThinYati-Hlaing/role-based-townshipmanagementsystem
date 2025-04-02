import React, { useState } from "react";
import { X, Eye, EyeOff } from "lucide-react";

const ChangePasswordModal = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  return (
    <div className="fixed inset-0 flex items-center justify-center z-40">
      <div className="bg-white px-5 py-3 w-[400px] rounded-lg shadow-lg z-40">
        <div className=" flex justify-between items-center mb-8">
          <h2 className="text-lg font-semibold">Change Password</h2>
          <button onClick={onClose}>
            <X className="w-6 h-6 text-gray-500 hover:text-black cursor-pointer" />
          </button>
        </div>

        <div className="space-y-3">
          <div className="relative">
            <input
              type={showCurrentPassword ? "text" : "password"}
              placeholder="Current Password"
              className="w-full p-2 border border-green-500 rounded-lg focus:outline-none"
            />
            <div className="absolute top-1/2 right-3 transform -translate-y-1/2">
              {showCurrentPassword ? (
                <Eye
                  className="w-6 h-6 text-gray-500 hover:text-black"
                  onClick={() => setShowCurrentPassword(false)}
                />
              ) : (
                <EyeOff
                  className="w-6 h-6 text-gray-500 hover:text-black"
                  onClick={() => setShowCurrentPassword(true)}
                />
              )}
            </div>
          </div>
          <div className="relative">
            <input
              type={showNewPassword ? "text" : "password"}
              placeholder="New Password"
              className="w-full p-2 border border-green-500 rounded-lg focus:outline-none"
            />
            <div className="absolute top-1/2 right-3 transform -translate-y-1/2">
              {showNewPassword ? (
                <Eye
                  className="w-6 h-6 text-gray-500 hover:text-black"
                  onClick={() => setShowNewPassword(false)}
                />
              ) : (
                <EyeOff
                  className="w-6 h-6 text-gray-500 hover:text-black"
                  onClick={() => setShowNewPassword(true)}
                />
              )}
            </div>
          </div>
          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm Password"
              className="w-full p-2 border border-green-500 rounded-lg focus:outline-none"
            />
            <div className="absolute top-1/2 right-3 transform -translate-y-1/2">
              {showConfirmPassword ? (
                <Eye
                  className="w-6 h-6 text-gray-500 hover:text-black"
                  onClick={() => setShowConfirmPassword(false)}
                />
              ) : (
                <EyeOff
                  className="w-6 h-6 text-gray-500 hover:text-black"
                  onClick={() => setShowConfirmPassword(true)}
                />
              )}
            </div>
          </div>

          <div className="flex justify-between gap-4 mb-2">
            <button
              onClick={onClose}
              className="px-2 py-2 w-1/2 border rounded-lg hover:bg-gray-100 cursor-pointer"
            >
              Cancel
            </button>
            <button className="px-2 py-2 w-1/2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 cursor-pointer">
              Change
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChangePasswordModal;
