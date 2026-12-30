import { useCallback, useState } from "react";
import useLoad from "../../hooks/useLoad";
import { errorMessage } from "../../lib/errors";
import adminService from "../../services/adminService";
import OrderCard from "../OrderCard";
import Notice from "../ui/Notice";
import { PageLoader } from "../ui/Spinner";

const FILTERS = { "": "All", placed: "Placed", shipped: "Shipped", delivered: "Delivered", cancelled: "Cancelled" };
const NEXT = {
  placed: [["shipped", "Mark as shipped"], ["cancelled", "Cancel order"]],
  shipped: [["delivered", "Mark as delivered"], ["cancelled", "Cancel order"]],
};
const PAGE = 50; // orders the server sends at a time

function Steps({ order, onChanged }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const move = async (status) => {
    if (status === "cancelled" && !window.confirm(`Cancel ${order.number}? Its pieces go back into stock.`)) return;
    setBusy(true);
    setError("");
    try {
      await adminService.setStatus(order.number, status);
      onChanged();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <div className="mt-5 flex flex-wrap gap-3">
        {NEXT[order.status]?.map(([status, label], i) => (
          <button key={status} type="button" disabled={busy} onClick={() => move(status)} className={`btn ${i ? "btn-plain" : ""}`}>
            {label}
          </button>
        ))}
      </div>
      <Notice className="mt-4">{error}</Notice>
    </>
  );
}

export default function Orders() {
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(0);
  const load = useCallback(() => adminService.orders(status, page * PAGE), [status, page]);
  const { data: orders, error, loading, reload } = useLoad(load);

  return (
    <>
      <div role="group" aria-label="Filter by status" className="mb-8 flex flex-wrap gap-3">
        {Object.entries(FILTERS).map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={status === id}
            onClick={() => {
              setStatus(id);
              setPage(0);
            }}
            className={`choice ${status === id ? "choice-on" : ""}`}
          >
            {label}
          </button>
        ))}
      </div>
      {error && <Notice onRetry={reload}>{errorMessage(error)}</Notice>}
      {!orders && !error && <PageLoader label="Loading orders" />}
      <div className={loading ? "opacity-60" : ""}>
        {orders?.length === 0 && <p>No orders here.</p>}
        {orders?.map((order) => (
          <OrderCard key={order.number} order={order}>
            <Steps order={order} onChanged={reload} />
          </OrderCard>
        ))}
      </div>
      {(page > 0 || orders?.length === PAGE) && (
        <div className="mt-6 flex gap-3">
          <button type="button" disabled={page === 0} onClick={() => setPage(page - 1)} className="btn btn-plain">
            Newer
          </button>
          <button type="button" disabled={orders?.length < PAGE} onClick={() => setPage(page + 1)} className="btn btn-plain">
            Older
          </button>
        </div>
      )}
    </>
  );
}
