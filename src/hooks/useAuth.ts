/* eslint-disable @typescript-eslint/no-explicit-any */
import { access } from "fs";
import { useSelector } from "react-redux";

export default function useAuth() {
  const user = useSelector((state: any) => state?.user);
  const auth = useSelector((state: any) => state?.auth);
  return {
    role_id: user.role.id,
    role_type: user.role.name,
    isAuthenticated: auth.isAuthenticated,
    access_token: auth.accessToken,
  };
}
