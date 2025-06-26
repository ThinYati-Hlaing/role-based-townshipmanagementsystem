import { useForm } from "react-hook-form";
import logo from "../../assets/logo/logo.svg";
import psw from "../../assets/logo/psw.svg";
import forgotPassword from "../../assets/images/icon/forgotpassword.svg";
import { EyeOff } from "lucide-react";
import {
  useLazyGetProfileQuery,
  useLazyLoginQuery,
} from "../../services/endpoints/auth.api";
import { loginSchema, LoginSchemaTypes } from "../../schema/login.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import useAuth from "../../hooks/useAuth";
import { Navigate } from "react-router-dom";
import { useState } from "react";
import useTranslation from "@/hooks/useTranslation";

export default function LoginPage() {
  const { t } = useTranslation();
  const [showPassword, setShowPassword] = useState(false);
  const [forgotPasswordModal, setForgotPasswordModal] = useState(false);

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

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
    } catch (error: any) {
      console.log(error);
      if (
        error?.error?.status === 400 &&
        error?.error?.data?.success === false
      ) {
        setErrorMessage(t("Username or password is incorrect."));
      } else {
        setErrorMessage(t("An unexpected error occurred. Please try again."));
      }
    }
  };
  if (isAuthenticated) {
    return <Navigate to="/work-item" />;
  }
  return (
    <>
      <div className="relative">
        {forgotPasswordModal && (
          <div className="fixed inset-0 z-30 flex items-center justify-center bg-black opacity-60"></div>
        )}
        <div className="relative flex min-h-screen flex-col items-center justify-center bg-white">
          <img src={logo} alt="Logo" className="h-32 w-32" />
          <h1 className="text-2xl font-semibold">{t("title")}</h1>
          <form
            onSubmit={handleSubmit(handleLogin)}
            className="w-full max-w-sm"
          >
            {errorMessage && (
              <p className="mb-3 text-center text-red-500">{errorMessage}</p>
            )}
            <input
              type="text"
              placeholder={t("username")}
              className="mb-3 w-full rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-green-500 focus:outline-none"
              {...register("username")}
            />
            {errors.username && (
              <p className="text-red-500">{errors.username.message}</p>
            )}

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder={t("password")}
                className="w-full rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-green-500 focus:outline-none"
                {...register("password")}
              />
              {errors.password && (
                <p className="text-red-500">{errors.password.message}</p>
              )}

              <div
                onClick={() => setShowPassword(!showPassword)}
                className={`absolute right-3 -translate-y-1/2 transform cursor-pointer items-center ${errors.password ? "top-1/3" : "top-1/2"}`}
              >
                {showPassword ? (
                  <img src={psw} alt="Show Password" />
                ) : (
                  <EyeOff className="w-[18px]" />
                )}
              </div>
            </div>
            <button
              type="submit"
              className="mt-4 w-full cursor-pointer rounded-lg bg-green-600 py-3 text-white hover:bg-green-700"
            >
              {t("Login")}
            </button>
            <div className="mt-3 text-center text-gray-600">
              {t("forgot password")}
              <button
                type="button"
                onClick={() => setForgotPasswordModal(true)}
                className="ml-1 cursor-pointer text-[#0000F4] underline"
              >
                click here
              </button>
            </div>
          </form>
        </div>
      </div>
      {forgotPasswordModal && (
        <div className="fixed inset-0 z-40 flex items-center justify-center">
          <div className="z-40 w-[350px] rounded-lg border-l-4 border-[#0066ff] bg-white px-5 py-3 shadow-lg">
            <div className="flex items-center space-x-2">
              <img src={forgotPassword} className="h-8 w-8" />
              <h6 className="font-semibold">{t("forgot password")}</h6>
            </div>
            <p className="mt-2 text-sm text-gray-700">
              {t(
                "If you don't remember your password, please contact to admin. Admin Phone Number -",
              )}{" "}
              <a href="tel:09695584631" className="text-blue-600 underline">
                09 695584631
              </a>
            </p>
            <button
              type="button"
              onClick={() => setForgotPasswordModal(false)}
              className="mt-3 w-full cursor-pointer rounded-md border-2 border-[#DDDDDD] px-4 py-2 shadow-md"
            >
              Ok
            </button>
          </div>
        </div>
      )}
    </>
  );
}
