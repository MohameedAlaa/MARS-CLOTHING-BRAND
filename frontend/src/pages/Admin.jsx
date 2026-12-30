import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import OrderCard from "../components/OrderCard";
import LoadError from "../components/ui/LoadError";
import { useAuth } from "../context/AuthContext";
import useLoad from "../hooks/useLoad";
import useTitle from "../hooks/useTitle";
import { errorMessage } from "../lib/errors";
import { DEPARTMENTS, STATUS, date } from "../lib/store";
import adminService from "../services/adminService";

// What staff can do next with an order. The server enforces the same steps.
const ACTIONS = {
  placed: [["shipped", "Mark as shipped"], ["cancelled", "Cancel order"]],
  shipped: [["delivered", "Mark as delivered"], ["cancelled", "Cancel order"]],
};
const PAGE = 50;

const loadProducts = () => adminService.getProducts();
const loadMessages = () => adminService.getMessages();

function Tabs({ items, value, onChange, label }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {items.map(([id, name]) => (
        <button
          key={id}
          type="button"
          aria-pressed={value === id}
          onClick={() => onChange(id)}
          className={`min-h-11 rounded-full border px-4 font-medium transition-colors ${
            value === id ? "border-ink bg-ink text-white" : "border-ink/30 hover:border-ink"
          }`}
        >
          {name}
        </button>
      ))}
    </div>
  );
}

function Orders() {
  const [status, setStatus] = useState("placed");
  const [skip, setSkip] = useState(0);
  const [failure, setFailure] = useState(null);
  const [busy, setBusy] = useState(null);
  const load = useCallback(
    () => adminService.getOrders({ status: status || undefined, skip }),
    [status, skip],
  );
  const { data, error, loading, reload } = useLoad(load);

  const change = async (order, next) => {
    if (next === "cancelled" && !window.confirm(`Cancel ${order.number}? Its pieces go back into stock.`)) return;
    setBusy(order.number);
    setFailure(null);
    try {
      await adminService.setStatus(order.number, next);
    } catch (err) {
      setFailure(errorMessage(err));
    }
    await reload();
    setBusy(null);
  };

  return (
    <>
      <Tabs
        label="Order status"
        items={[...Object.entries(STATUS), ["", "All"]]}
        value={status}
        onChange={(next) => {
          setStatus(next);
          setSkip(0);
        }}
      />
      {failure && (
        <p role="alert" className="notice mt-5">
          {failure}
        </p>
      )}
      {error && <LoadError error={error} onRetry={reload} />}
      <div className={`mt-6 space-y-5 ${loading ? "opacity-60" : ""}`}>
        {data?.length === 0 && <p className="py-6 text-lg">No orders here.</p>}
        {data?.map((order) => (
          <OrderCard key={order.number} order={order}>
            {ACTIONS[order.status] && (
              <div className="mt-5 flex flex-wrap gap-3">
                {ACTIONS[order.status].map(([next, name], i) => (
                  <button
                    key={next}
                    type="button"
                    disabled={busy === order.number}
                    onClick={() => change(order, next)}
                    className={i ? "btn-line" : "btn-ink"}
                  >
                    {name}
                  </button>
                ))}
              </div>
            )}
          </OrderCard>
        ))}
      </div>
      {(skip > 0 || data?.length === PAGE) && (
        <div className="mt-8 flex gap-3">
          <button type="button" className="btn-line" disabled={!skip} onClick={() => setSkip(skip - PAGE)}>
            Newer
          </button>
          <button type="button" className="btn-line" disabled={data?.length < PAGE} onClick={() => setSkip(skip + PAGE)}>
            Older
          </button>
        </div>
      )}
    </>
  );
}

function ProductRow({ product }) {
  const [saved, setSaved] = useState(product);
  const [note, setNote] = useState(null);
  const [busy, setBusy] = useState(false);

  const save = async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setNote(null);
    try {
      const change = {
        price: Number(form.get("price")),
        active: form.has("active"),
        stock: Object.fromEntries(saved.variants.map((v) => [v.id, Number(form.get(`stock-${v.id}`))])),
      };
      setSaved(await adminService.editProduct(saved.id, change));
      setNote({ text: "Saved" });
    } catch (err) {
      setNote({ text: errorMessage(err), bad: true });
    }
    setBusy(false);
  };

  const box = "input !min-h-11 !px-2 text-center tabular-nums";
  return (
    <form onSubmit={save} onChange={() => setNote(null)} className="flex flex-wrap items-end gap-x-5 gap-y-3 py-5">
      <img src={saved.images[0]} alt="" className="h-20 w-14 rounded bg-haze object-cover" />
      <p className="min-w-48 flex-1 self-center font-semibold">
        {saved.name}
        <span className="soft block font-normal">
          {DEPARTMENTS[saved.department]}, {saved.color.toLowerCase()}
        </span>
      </p>
      <label className="w-24 text-sm">
        Price, EGP
        <input name="price" type="number" min="1" max="1000000" required defaultValue={saved.price} className={box} />
      </label>
      <fieldset className="flex gap-2">
        <legend className="sr-only">Stock</legend>
        {saved.variants.map((v) => (
          <label key={v.id} className="w-16 text-sm">
            {v.size}
            <span className="sr-only"> in stock</span>
            <input name={`stock-${v.id}`} type="number" min="0" max="10000" required defaultValue={v.stock} className={box} />
          </label>
        ))}
      </fieldset>
      <label className="flex min-h-11 items-center gap-2">
        <input name="active" type="checkbox" defaultChecked={saved.active} className="h-5 w-5 accent-ink" />
        In the store
      </label>
      <button type="submit" disabled={busy} className="btn-ink !min-h-11 !px-5">
        Save
      </button>
      <p role="status" className={`w-full text-sm empty:hidden ${note?.bad ? "text-planet-deep" : ""}`}>
        {note?.text}
      </p>
    </form>
  );
}

function Products() {
  const { data, error, reload } = useLoad(loadProducts);
  if (error) return <LoadError error={error} onRetry={reload} />;
  return (
    <div className="divide-y divide-ink-faint">
      {data?.map((product) => (
        <ProductRow key={product.id} product={product} />
      ))}
    </div>
  );
}

function Messages() {
  const { data, error, reload } = useLoad(loadMessages);
  if (error) return <LoadError error={error} onRetry={reload} />;
  return (
    <ul className="divide-y divide-ink-faint">
      {data?.length === 0 && <li className="py-6 text-lg">No messages yet.</li>}
      {data?.map((message) => (
        <li key={message.id} className="max-w-prose py-5">
          <p className="font-semibold">{message.name}</p>
          <p className="soft">
            <a href={`mailto:${message.email}`} className="link">
              {message.email}
            </a>
            , {date(message.created_at)}
          </p>
          <p className="mt-3 whitespace-pre-wrap break-words">{message.body}</p>
        </li>
      ))}
    </ul>
  );
}

const TABS = { orders: ["Orders", Orders], products: ["Products", Products], messages: ["Messages", Messages] };

export default function Admin() {
  useTitle("Manage store");
  const { user, loading } = useAuth();
  const [tab, setTab] = useState("orders");
  const Panel = TABS[tab][1];

  if (loading) return <div className="min-h-[60vh]" aria-busy="true" />;
  if (!user?.is_admin) {
    return (
      <div className="page py-20">
        <h1 className="text-title">This page is for store staff</h1>
        <Link to="/account" state={{ from: "/admin" }} className="btn-main mt-8">
          {user ? "Go to your account" : "Sign in"}
        </Link>
      </div>
    );
  }
  return (
    <div className="page py-10 sm:py-14">
      <h1 className="text-title">Manage store</h1>
      <div role="group" aria-label="Section" className="mb-8 mt-6 flex gap-6 border-b border-ink-faint">
        {Object.entries(TABS).map(([id, [name]]) => (
          <button
            key={id}
            type="button"
            aria-pressed={tab === id}
            onClick={() => setTab(id)}
            className={`-mb-px min-h-12 border-b-2 text-lg font-semibold ${
              tab === id ? "border-planet" : "border-transparent text-ink-soft hover:text-ink"
            }`}
          >
            {name}
          </button>
        ))}
      </div>
      <Panel />
    </div>
  );
}
