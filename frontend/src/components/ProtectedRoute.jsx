import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Notice from "./ui/Notice";
import { PageLoader } from "./ui/Spinner";

/** Signed-in pages. Remembers the page so that signing in can return to it. */
export default function ProtectedRoute({ admin = false }) {
  const { user, loading, error, retry } = useAuth();
  const location = useLocation();

  if (loading) return <PageLoader />;
  if (user && (!admin || user.is_admin)) return <Outlet />;
  if (user || error) {
    return (
      <div className="page page-top max-w-xl">
        <Notice onRetry={error ? retry : undefined}>{error ?? "This page is for store staff."}</Notice>
      </div>
    );
  }
  return <Navigate to="/sign-in" state={{ from: location.pathname }} replace />;
}
