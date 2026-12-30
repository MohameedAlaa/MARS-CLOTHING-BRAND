import { STATUS, date, price } from "../lib/store";

const STEPS = ["placed", "shipped", "delivered"];

export default function OrderCard({ order, children }) {
  const reached = STEPS.indexOf(order.status);
  return (
    <article className="rounded-2xl border border-ink-faint p-5 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="wide text-xl">{order.number}</h3>
        <p className="soft">{date(order.created_at)}</p>
      </div>

      {order.status === "cancelled" ? (
        <p className="notice mt-4">This order was cancelled.</p>
      ) : (
        <ol className="mt-5 grid grid-cols-3 gap-2">
          {STEPS.map((step, i) => (
            <li
              key={step}
              aria-current={i === reached ? "step" : undefined}
              className={`border-t-4 pt-2 text-sm sm:text-base ${
                i <= reached ? "border-planet font-medium" : "border-ink-faint text-ink-soft"
              }`}
            >
              {STATUS[step]}
            </li>
          ))}
        </ol>
      )}

      <ul className="mt-5 divide-y divide-ink-faint">
        {order.items.map((item) => (
          <li key={`${item.name}-${item.size}`} className="flex items-center gap-4 py-3">
            <img src={item.image} alt="" className="h-16 w-11 rounded bg-haze object-cover" />
            <p className="flex-1">
              {item.name}
              <span className="soft block text-sm">
                Size {item.size}, {item.quantity} × {price(item.price)}
              </span>
            </p>
            <p className="tabular-nums">{price(item.price * item.quantity)}</p>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-ink-faint pt-4">
        <p className="soft">
          {order.name}, {order.phone}
          <br />
          {order.address}, {order.governorate}
          {order.note && (
            <>
              <br />
              Note: {order.note}
            </>
          )}
        </p>
        <p className="text-lg font-semibold tabular-nums">{price(order.total)}</p>
      </div>
      {children}
    </article>
  );
}
