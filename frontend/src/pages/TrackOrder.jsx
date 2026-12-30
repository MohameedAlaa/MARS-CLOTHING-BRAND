import { useState } from "react";
import OrderCard from "../components/OrderCard";
import Field from "../components/ui/Field";
import useSubmit from "../hooks/useSubmit";
import useTitle from "../hooks/useTitle";
import storeService from "../services/storeService";

export default function TrackOrder() {
  useTitle("Track an order");
  const [order, setOrder] = useState(null);
  const { busy, error, fields, submit } = useSubmit(async ({ number, phone }) => {
    setOrder(null);
    setOrder(await storeService.findOrder(number, phone));
  });

  return (
    <div className="page max-w-4xl py-12 sm:py-16">
      <h1 className="text-title">Track an order</h1>
      <form onSubmit={submit} className="mt-8 grid items-start gap-5 sm:grid-cols-[1fr_1fr_auto]">
        <Field label="Order number" name="number" placeholder="MARS-" autoCapitalize="characters" required error={fields.number} />
        <Field label="Mobile number" name="phone" type="tel" autoComplete="tel" required error={fields.phone} />
        <button type="submit" disabled={busy} className="btn-main sm:mt-[1.875rem]">
          {busy ? "Looking…" : "Find order"}
        </button>
      </form>
      {error && (
        <p role="alert" className="notice mt-6">
          {error}
        </p>
      )}
      <div className="mt-10" aria-live="polite">
        {order && <OrderCard order={order} />}
      </div>
    </div>
  );
}
