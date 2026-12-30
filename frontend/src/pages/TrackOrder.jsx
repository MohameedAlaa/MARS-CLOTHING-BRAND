import { useState } from "react";
import { useLocation } from "react-router-dom";
import OrderCard from "../components/OrderCard";
import Field from "../components/ui/Field";
import Notice from "../components/ui/Notice";
import { errorMessage } from "../lib/errors";
import storeService from "../services/storeService";
import useTitle from "../hooks/useTitle";

function Find({ onFound }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    const { number, phone } = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    setError("");
    try {
      onFound(await storeService.findOrder(number, phone));
    } catch (err) {
      setError(errorMessage(err));
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="mt-8 grid max-w-md gap-5">
      <Field label="Order number" name="number" placeholder="MARS-ABC234" autoCapitalize="characters" required minLength={4} maxLength={12} />
      <Field label="Mobile number on the order" name="phone" type="tel" autoComplete="tel" required maxLength={20} />
      <Notice>{error}</Notice>
      <button type="submit" disabled={busy} className="btn">
        Find order
      </button>
    </form>
  );
}

export default function TrackOrder() {
  const { state } = useLocation();
  const [order, setOrder] = useState(state?.order ?? null);
  const justPlaced = state?.justPlaced && order?.number === state.order.number;
  useTitle(justPlaced ? "Order placed" : "Track an order");

  return (
    <div className="page page-top !max-w-3xl">
      <h1>{justPlaced ? "Your order is in" : order ? "Your order" : "Track an order"}</h1>
      {justPlaced && (
        <p className="mb-8 mt-5 max-w-prose text-lg">
          Keep the number <strong>{order.number}</strong>. With your mobile number, it finds this order
          again on the Track an order page.
        </p>
      )}
      {order ? (
        <div className="mt-8">
          <OrderCard order={order} />
          {!justPlaced && (
            <button type="button" onClick={() => setOrder(null)} className="link">
              Find another order
            </button>
          )}
        </div>
      ) : (
        <Find onFound={setOrder} />
      )}
    </div>
  );
}
