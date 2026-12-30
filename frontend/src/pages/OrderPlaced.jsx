import { Link, Navigate, useLocation } from "react-router-dom";
import OrderCard from "../components/OrderCard";
import useTitle from "../hooks/useTitle";

export default function OrderPlaced() {
  useTitle("Order placed");
  const order = useLocation().state?.order;
  if (!order) return <Navigate to="/track" replace />;

  return (
    <div className="page max-w-4xl py-12 sm:py-16">
      <h1 className="text-title">Your order is placed</h1>
      <p className="soft mb-8 mt-3 max-w-xl text-lg">
        Keep the number <strong className="font-semibold text-ink">{order.number}</strong>. With it and your
        phone number you can{" "}
        <Link to="/track" className="link text-ink">
          track the order
        </Link>
        .
      </p>
      <OrderCard order={order} />
      <Link to="/" className="btn-line mt-8">
        Keep shopping
      </Link>
    </div>
  );
}
