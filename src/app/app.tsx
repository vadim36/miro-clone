import { ROUTES } from "@/shared/model/routes";
import { Outlet, useLocation } from "react-router-dom";

export function App() {
  const location = useLocation();
  const isAuthPage =
    location.pathname === ROUTES.SIGNIN || location.pathname === ROUTES.SIGNUP;

  return (
    <div>
      {!isAuthPage && <h1>App Header</h1>}
      <Outlet />
    </div>
  );
}
