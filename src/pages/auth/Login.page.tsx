import { useForm } from "react-hook-form";
import logo from "../../assets/logo/logo.svg";
import psw from "../../assets/logo/psw.svg";
import forgotPassword from "../../assets/images/icon/forgotpassword.svg";
import { EyeOff } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

import {
  useLazyGetProfileQuery,
  useLazyLoginQuery,
} from "../../services/endpoints/auth.api";
import { loginSchema, LoginSchemaTypes } from "../../schema/login.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import useAuth from "../../hooks/useAuth";
import { Navigate } from "react-router-dom";
import { useState } from "react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isToastVisible, setIsToastVisible] = useState(false);

  const { isAuthenticated } = useAuth();
  const [login] = useLazyLoginQuery();
  const [getUser] = useLazyGetProfileQuery();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchemaTypes>({
    resolver: zodResolver(loginSchema),
  });

  const forgotPasswordToast = () => {
    setIsToastVisible(true);
    toast(
      (t) => (
        <div className="border-radius-2 ml-0 flex flex-col p-4">
          <div className="flex items-center space-x-2">
            <img src={forgotPassword} className="h-8 w-8" />
            <h6 className="font-semibold">Forgot Password</h6>
          </div>
          <p className="mt-2 text-sm text-gray-700">
            Forgot your password? Please contact the admin! <br />
            Admin Phone:{" "}
            <a href="tel:09695584631" className="text-blue-600 underline">
              09 695584631
            </a>
          </p>
          <button
            className="mt-3 cursor-pointer rounded-md border-2 border-[#DDDDDD] px-4 py-2 shadow-md"
            onClick={() => {
              toast.dismiss(t.id);
              setIsToastVisible(false);
            }}
          >
            Ok
          </button>
        </div>
      ),
      {
        duration: Infinity,
        position: "top-center",
      },
    );
  };

  const handleLogin = async (data: LoginSchemaTypes) => {
    try {
      const res = await login({
        login: data.username,
        password: data.password,
        source: "web",
      }).unwrap();
      if (res) {
        await getUser({}).unwrap();
      }
    } catch (error) {
      console.log(error);
    }
  };
  if (isAuthenticated) {
    return <Navigate to="/work-item" />;
  }
  return (
    <div className="relative">
      {isToastVisible && (
        <div className="fixed inset-0 z-30 bg-black opacity-50"></div>
      )}
      <div className="relative flex min-h-screen flex-col items-center justify-center bg-white p-4">
        <img src={logo} alt="Logo" className="h-32 w-32" />
        <h1 className="text-2xl font-semibold">Mingalar Hninthar</h1>
        <form onSubmit={handleSubmit(handleLogin)} className="w-full max-w-sm">
          <input
            type="text"
            placeholder="Username"
            className="mb-3 w-full rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-green-500 focus:outline-none"
            {...register("username")}
          />
          {errors.username && (
            <p className="text-red-500">{errors.username.message}</p>
          )}

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-green-500 focus:outline-none"
              {...register("password")}
            />
            {errors.password && (
              <p className="text-red-500">{errors.password.message}</p>
            )}

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-3 flex items-center text-gray-500"
            >
              {showPassword ? (
                <img src={psw} alt="Show Password" />
              ) : (
                <EyeOff className="w-[18px]" />
              )}
            </button>
          </div>
          <button
            type="submit"
            className="mt-4 w-full rounded-lg bg-green-600 py-3 text-white hover:bg-green-700"
          >
            Login
          </button>
          <div className="mt-3 text-center text-gray-600">
            Forgot password?
            <button
              onClick={forgotPasswordToast}
              className="ml-1 cursor-pointer text-[#0000F4] underline"
            >
              click here
            </button>
          </div>
        </form>
        <Toaster
          containerStyle={{
            position: "absolute",
            top: "37%",
            left: "0%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: "100vh",
            width: "100vw",
          }}
        />
      </div>
    </div>
  );
}
