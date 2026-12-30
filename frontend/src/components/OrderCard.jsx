import { day, money } from "../lib/store";

const STATUS = {
  placed: "Placed. We're getting it ready.",
  shipped: "Shipped. It's on the way.",
  delivered: "Delivered.",
  cancelled: "Cancelled.",
};

/** One order: what was bought, where it goes and how far it got. */
export default function OrderCard({ order, children }) {
  return (
    <article className="border-t-2 border-indigo py-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="text-lg">{order.number}</h3>
        <p>{day(order.created_at)}</p>
      </div>
      <p className={`mt-1 font-medium ${order.status === "cancelled" ? "text-planet" : ""}`}>
        {STATUS[order.status]}
      </p>
      <ul className="mt-5 space-y-4">
        {order.items.map((item) => (
          <li key={`${item.name}-${item.size}`} className="flex gap-4">
            <img src={item.image} alt="" width="64" height="96" className="h-24 w-16 bg-sky-light object-cover" />
            <div className="flex-1">
              <p className="font-medium">{item.name}</p>
              <p className="text-indigo-soft">
                Size {item.size}, quantity {item.quantity}
              </p>
            </div>
            <p>{money(item.price * item.quantity)}</p>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap justify-between gap-6">
        <address className="max-w-prose not-italic">
          {order.name}, {order.phone}
          <br />
          {order.address}, {order.governorate}
          {order.note && (
            <>
              <br />
              Note: {order.note}
            </>
          )}
        </address>
        <p className="text-xl font-semibold">{money(order.total)}</p>
      </div>
      {children}
    </article>
  );
}
