import { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { DefaultLayout } from "@/pages";

type RouteProps = {
  children: ReactNode;
  allowRoles: string[];
};

export default function ProtectedRoute({ children, allowRoles }: RouteProps) {
  const { isAuthenticated, role_type } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }
  if (!allowRoles.includes(String(role_type).toLowerCase())) {
    return <h5>Accept denied</h5>;
  }
  return <DefaultLayout>{children}</DefaultLayout>;
}
