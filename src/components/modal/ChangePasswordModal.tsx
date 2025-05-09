import { useState } from "react";
import { X, Eye, EyeOff } from "lucide-react";
import { useChangePasswordMutation } from "@/services/endpoints/auth.api";
import { useForm } from "react-hook-form";
// import ChangePasswordSuccessModal from "./ChangePasswordSuccessModal";
import toast from "react-hot-toast";
import sucessAlert from "../../assets/images/icon/success_alert.svg";

type ChangePasswordFormValues = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};
const ChangePasswordModal = ({
  // isOpen,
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
            className="fixed top-0 right-0 flex h-screen w-full items-start justify-end transition-opacity duration-200"
          >
            <div className="z-50 mt-16 mr-7">
              <div className="flex w-[300px] flex-col rounded-md border-b-4 border-green-300 bg-gray-300 px-2">
                <div className="mb-4 flex justify-between">
                  <div className="flex items-center space-x-2">
                    <img src={sucessAlert} alt="success" className="h-4 w-4" />
                    <h6 className="text-sm font-semibold text-green-600">
                      Success
                    </h6>
                  </div>
                  <button onClick={() => toast.dismiss(t.id)}>
                    <X className="h-5 w-5 cursor-pointer text-gray-500 hover:text-black" />
                  </button>
                </div>
                <div className="mt-1 ml-6 text-sm">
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
        <div className="fixed inset-0 z-30 bg-black opacity-50"></div>
        <div className="fixed inset-0 z-40 flex items-center justify-center">
          <div className="w-[400px] rounded-lg bg-white px-5 py-3 shadow-lg">
            <div className="mb-2 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Change Password</h2>
              <button onClick={onClose}>
                <X className="h-6 w-6 cursor-pointer text-gray-500 hover:text-black" />
              </button>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* Current Password */}
              <div className="relative">
                <input
                  type={showCurrentPassword ? "text" : "password"}
                  placeholder="Current Password"
                  className="w-full rounded-lg border border-green-500 p-2 focus:outline-none"
                  {...register("currentPassword", {
                    required: "Current Password is required",
                  })}
                />
                <div
                  className={`absolute right-3 -translate-y-1/2 transform items-center ${errors.currentPassword ? "top-1/3" : "top-1/2"}`}
                >
                  {showCurrentPassword ? (
                    <Eye
                      className="h-6 w-6 text-gray-500 hover:text-black"
                      onClick={() => setShowCurrentPassword(false)}
                    />
                  ) : (
                    <EyeOff
                      className="h-6 w-6 text-gray-500 hover:text-black"
                      onClick={() => setShowCurrentPassword(true)}
                    />
                  )}
                </div>
                {errors.currentPassword && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.currentPassword.message}
                  </p>
                )}
              </div>

              {/* New Password */}
              <div className="relative">
                <input
                  type={showNewPassword ? "text" : "password"}
                  placeholder="New Password"
                  className="w-full rounded-lg border border-green-500 p-2 focus:outline-none"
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
                      className="h-6 w-6 text-gray-500 hover:text-black"
                      onClick={() => setShowNewPassword(false)}
                    />
                  ) : (
                    <EyeOff
                      className="h-6 w-6 text-gray-500 hover:text-black"
                      onClick={() => setShowNewPassword(true)}
                    />
                  )}
                </div>
                {errors.newPassword && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.newPassword.message}
                  </p>
                )}
              </div>

              {/* Confirm Password */}
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                  className="w-full rounded-lg border border-green-500 p-2 focus:outline-none"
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
                      className="h-6 w-6 text-gray-500 hover:text-black"
                      onClick={() => setShowConfirmPassword(false)}
                    />
                  ) : (
                    <EyeOff
                      className="h-6 w-6 text-gray-500 hover:text-black"
                      onClick={() => setShowConfirmPassword(true)}
                    />
                  )}
                </div>
                {errors.confirmPassword && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>

              {/* Buttons */}
              <div className="mb-2 flex justify-between gap-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-1/2 cursor-pointer rounded-lg border px-2 py-2 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 cursor-pointer rounded-lg bg-yellow-500 px-2 py-2 text-white hover:bg-yellow-600"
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
