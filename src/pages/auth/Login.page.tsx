import { useForm } from "react-hook-form";
import {
  useLazyGetProfileQuery,
  useLazyLoginQuery,
} from "../../services/endpoints/auth.api";
import { loginSchema, LoginSchemaTypes } from "../../schema/login.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import useAuth from "../../hooks/useAuth";
import { Navigate } from "react-router-dom";

export default function LoginPage() {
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
    } catch (error) {
      console.log(error);
    }
  };
  if (isAuthenticated) {
    return <Navigate to="/" />;
  }
  return (
    <div className="w-full h-screen grid place-items-center">
      <form
        action=""
        onSubmit={handleSubmit(handleLogin)}
        className=" w-[90%] md:w-[300px] space-y-2"
      >
        <input
          type="text"
          className=" border w-full px-3 py-2 rounded-md"
          placeholder="Username"
          {...register("username")}
        />
        {errors.username && (
          <p className="text-red-500">{errors.username.message}</p>
        )}
        <input
          type="password"
          className=" border w-full px-3 py-2 rounded-md"
          placeholder="Password"
          {...register("password")}
        />
        {errors.password && (
          <p className="text-red-500">{errors.password.message}</p>
        )}
        <button
          type="submit"
          className=" w-full px-5 py-2 bg-blue-800 rounded-md text-white cursor-pointer"
        >
          Login
        </button>
      </form>
    </div>
  );
}
