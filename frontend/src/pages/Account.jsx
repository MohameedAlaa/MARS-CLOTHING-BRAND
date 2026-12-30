import { Link } from "react-router-dom";
import OrderCard from "../components/OrderCard";
import Notice from "../components/ui/Notice";
import { PageLoader } from "../components/ui/Spinner";
import { useAuth } from "../context/AuthContext";
import useLoad from "../hooks/useLoad";
import useTitle from "../hooks/useTitle";
import { errorMessage } from "../lib/errors";
import storeService from "../services/storeService";

export default function Account() {
  const { user, logout } = useAuth();
  const { data: orders, error, reload } = useLoad(storeService.myOrders);
  useTitle("Your account");

  return (
    <div className="page page-top !max-w-4xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1>{user.name}</h1>
          <p className="mt-2">{user.email}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {user.is_admin && (
            <Link to="/admin" className="btn">
              Manage the store
            </Link>
          )}
          <button type="button" onClick={logout} className="btn btn-plain">
            Sign out
          </button>
        </div>
      </div>
      <h2 className="mb-6 mt-14">Your orders</h2>
      {error && <Notice onRetry={reload}>{errorMessage(error)}</Notice>}
      {!orders && !error && <PageLoader label="Loading your orders" />}
      {orders?.length === 0 && (
        <p>
          You have no orders yet. Orders you place while signed in are kept here.{" "}
          <Link to="/outfit" className="link">
            Build an outfit
          </Link>
        </p>
      )}
      {orders?.map((order) => (
        <OrderCard key={order.number} order={order} />
      ))}
    </div>
  );
}
