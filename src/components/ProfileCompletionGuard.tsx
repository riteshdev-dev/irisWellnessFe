import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/useAuth.ts";
import { needsProfileCompletion } from "../lib/paths.ts";

export function ProfileCompletionGuard() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <div className="portal-loading">Checking your session…</div>;
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  if (needsProfileCompletion(user) && location.pathname !== "/profile") {
    return <Navigate to="/profile" replace />;
  }

  return <Outlet />;
}
