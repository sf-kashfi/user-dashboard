import { Suspense, lazy } from "react";
import { useRoutes } from "react-router-dom";
import type { ComponentType } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import ProtectedRoute from "./ProtectedRoute";

const Loadable = <P extends object>(Component: ComponentType<P>) => {
  return (props: P) => (
    <Suspense fallback={<div>Loading...</div>}>
      <Component {...props} />
    </Suspense>
  );
};

//
const Users = Loadable(lazy(() => import("../pages/Users")));
const Logs = Loadable(lazy(() => import("../pages/Logs")));
const UserDetails = Loadable(lazy(() => import("../pages/UserDetails")));
const Login = Loadable(lazy(() => import("../pages/Login")));
//

export default function Router() {
  return useRoutes([
    {
      path: "auth",
      children: [
        {
          path: "login",
          element: <Login />,
        },
      ],
    },
    {
      path: "",
      element: (
        <ProtectedRoute>
          <DashboardLayout />
        </ProtectedRoute>
      ),
      children: [
        { index: true, element: <Users /> },
        { path: "users/:id", element: <UserDetails /> },
        { path: "logs", element: <Logs /> },
      ],
    },
  ]);
}
