import { useState } from "react";
import { X, Eye, EyeOff } from "lucide-react";
import { useChangePasswordMutation } from "@/services/endpoints/auth.api";
import { useForm } from "react-hook-form";
import ChangePasswordSuccessModal from "./ChangePasswordSuccessModal";
import toast from "react-hot-toast";
import sucessAlert from "../../assets/images/icon/success_alert.svg";

type ChangePasswordFormValues = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};
const ChangePasswordModal = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  const [changePassword, { isLoading }] = useChangePasswordMutation();
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ChangePasswordFormValues>();

  const onSubmit = async (data: ChangePasswordFormValues) => {
    if (data.confirmPassword !== data.newPassword) {
      alert("New password and Confirm password do not match!");
      return;
    }

    try {
      await changePassword({
        old_password: data.currentPassword,
        new_password: data.newPassword,
      }).unwrap();

      onClose();
      toast.custom((t) => {
        setTimeout(() => toast.dismiss(t.id), 2000);

        return (
          <div
            style={{
              backgroundColor: "rgba(0, 0, 0, 0.5)",
            }}
            className="fixed w-full h-screen top-0 right-0 flex justify-end items-start transition-opacity duration-200 "
          >
            <div className="mt-16 mr-7 z-50">
              <div className="flex flex-col w-[300px] bg-gray-300 px-2 rounded-md border-b-4 border-green-300">
                <div className="flex justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <img src={sucessAlert} alt="success" className="w-4 h-4" />
                    <h6 className="text-green-600 text-sm font-semibold">
                      Success
                    </h6>
                  </div>
                  <button onClick={() => toast.dismiss(t.id)}>
                    <X className="w-5 h-5 text-gray-500 hover:text-black cursor-pointer" />
                  </button>
                </div>
                <div className="ml-6 text-sm mt-1">
                  <p>You have successfully changed password</p>
                </div>
              </div>
            </div>
          </div>
        );
      });
    } catch (error) {
      toast.error("Failed to change password. Please try again.");
      console.error("Error changing password:", error);
    }
  };

  return (
    <>
      <div className="">
        <div className="fixed inset-0 bg-black opacity-50 z-30"></div>
        <div className="fixed inset-0 flex items-center justify-center z-40">
          <div className="bg-white px-5 py-3 w-[400px] rounded-lg shadow-lg">
            <div className=" flex justify-between items-center mb-2">
              <h2 className="text-lg font-semibold">Change Password</h2>
              <button onClick={onClose}>
                <X className="w-6 h-6 text-gray-500 hover:text-black cursor-pointer" />
              </button>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* Current Password */}
              <div className="relative">
                <input
                  type={showCurrentPassword ? "text" : "password"}
                  placeholder="Current Password"
                  className="w-full p-2 border border-green-500 rounded-lg focus:outline-none"
                  {...register("currentPassword", {
                    required: "Current Password is required",
                  })}
                />
                <div
                  className={`absolute right-3 items-center transform -translate-y-1/2 ${errors.currentPassword ? " top-1/3" : " top-1/2"}`}
                >
                  {showCurrentPassword ? (
                    <Eye
                      className="w-6 h-6 text-gray-500 hover:text-black "
                      onClick={() => setShowCurrentPassword(false)}
                    />
                  ) : (
                    <EyeOff
                      className="w-6 h-6 text-gray-500 hover:text-black"
                      onClick={() => setShowCurrentPassword(true)}
                    />
                  )}
                </div>
                {errors.currentPassword && (
                  <p className="  text-red-500 text-sm mt-1">
                    {errors.currentPassword.message}
                  </p>
                )}
              </div>

              {/* New Password */}
              <div className="relative">
                <input
                  type={showNewPassword ? "text" : "password"}
                  placeholder="New Password"
                  className="w-full p-2 border border-green-500 rounded-lg focus:outline-none"
                  {...register("newPassword", {
                    required: "New Password is required",
                    minLength: {
                      value: 4,
                      message: "Password must be at least 4 characters long",
                    },
                  })}
                />
                <div
                  className={`absolute right-3 items-center transform -translate-y-1/2 ${errors.newPassword ? " top-1/3" : " top-1/2"}`}
                >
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
                {errors.newPassword && (
                  <p className=" text-red-500 text-sm mt-1">
                    {errors.newPassword.message}
                  </p>
                )}
              </div>

              {/* Confirm Password */}
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                  className="w-full p-2 border border-green-500 rounded-lg focus:outline-none"
                  {...register("confirmPassword", {
                    required: "Confirm Password is required",
                    validate: (value) =>
                      value === watch("newPassword") ||
                      "Passwords do not match",
                  })}
                />
                <div
                  className={`absolute right-3 items-center transform -translate-y-1/2 ${errors.confirmPassword ? " top-1/3" : " top-1/2"}`}
                >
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
                {errors.confirmPassword && (
                  <p className=" text-red-500 text-sm mt-1">
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>

              {/* Buttons */}
              <div className="flex justify-between gap-4 mb-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-2 py-2 w-1/2 border rounded-lg hover:bg-gray-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-2 py-2 w-1/2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 cursor-pointer"
                  disabled={isLoading}
                >
                  Change
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChangePasswordModal;
