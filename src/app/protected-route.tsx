import { enableMocking } from "@/shared/api";
import { ROUTES } from "@/shared/model/routes";
import { useSession } from "@/shared/model/session";
import { Navigate, Outlet, redirect } from "react-router-dom";

export function ProtectedRoute() {
  const { session } = useSession();

  if (!session) {
    return <Navigate to={ROUTES.SIGNIN} />;
  }

  return <Outlet />;
}

export async function protectedLoader() {
  await enableMocking();
  const token = await useSession.getState().getTokenOrRefreshOrThrow();

  if (!token) {
    return redirect(ROUTES.SIGNIN);
  }

  return null;
}
