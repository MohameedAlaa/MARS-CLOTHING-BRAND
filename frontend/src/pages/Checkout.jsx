import { useRef, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import Catalogue from "../components/Catalogue";
import Field from "../components/ui/Field";
import Notice from "../components/ui/Notice";
import Spinner from "../components/ui/Spinner";
import { useAuth } from "../context/AuthContext";
import { useBag } from "../context/BagContext";
import { useCatalogue } from "../context/CatalogueContext";
import { errorMessage } from "../lib/errors";
import { GOVERNORATES, money } from "../lib/store";
import storeService from "../services/storeService";
import useTitle from "../hooks/useTitle";

function CheckoutForm() {
  const { user } = useAuth();
  const { lines, gone, total, clear } = useBag();
  const { reload } = useCatalogue();
  const navigate = useNavigate();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const attempt = useRef({});
  const placed = useRef(false);

  if (!placed.current && (!lines.length || gone.length)) return <Navigate to="/bag" replace />;

  const submit = async (event) => {
    event.preventDefault();
    if (sending) return;
    const order = {
      ...Object.fromEntries(new FormData(event.currentTarget)),
      expected_total: total,
      items: lines.map((l) => ({ variant_id: l.variant.id, quantity: l.quantity })),
    };
    // Sending the same order again keeps its id, so a lost answer cannot order twice.
    const contents = JSON.stringify(order);
    if (attempt.current.contents !== contents)
      attempt.current = { contents, id: crypto.randomUUID() };

    setSending(true);
    setError("");
    try {
      const saved = await storeService.placeOrder({ ...order, request_id: attempt.current.id });
      placed.current = true;
      navigate("/track", { replace: true, state: { order: saved, justPlaced: true } });
      clear();
      reload();
    } catch (err) {
      setError(errorMessage(err));
      setSending(false);
      if (err.response?.status === 409) reload(); // stock or a price changed
    }
  };

  return (
    <div className="page page-top">
      <h1>Check out</h1>
      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_22rem] lg:gap-16">
        <form onSubmit={submit} className="grid max-w-2xl gap-5 sm:grid-cols-2">
          {!user && (
            <p className="sm:col-span-2">
              No account needed.{" "}
              <Link to="/sign-in" state={{ from: "/checkout" }} className="link">
                Sign in
              </Link>{" "}
              to keep this order in your account.
            </p>
          )}
          <Field label="Full name" name="name" autoComplete="name" defaultValue={user?.name} required minLength={2} maxLength={80} />
          <Field label="Mobile number" name="phone" type="tel" autoComplete="tel" placeholder="01012345678" required maxLength={20} />
          <Field label="Governorate" name="governorate" autoComplete="address-level1" defaultValue="" required className="sm:col-span-2">
            <option value="" disabled>
              Choose one
            </option>
            {GOVERNORATES.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </Field>
          <Field
            label="Address"
            name="address"
            autoComplete="street-address"
            hint="Area, street, building, floor and flat"
            rows={3}
            required
            minLength={8}
            maxLength={300}
            className="sm:col-span-2"
          />
          <Field label="Note for the courier (optional)" name="note" maxLength={300} className="sm:col-span-2" />
          <Notice className="sm:col-span-2">{error}</Notice>
          <button type="submit" disabled={sending} className="btn sm:col-span-2">
            {sending && <Spinner />}
            {sending ? "Placing your order" : `Place order, ${money(total)}`}
          </button>
        </form>
        <section aria-label="Your bag" className="order-first self-start bg-sky-light p-6 lg:order-none">
          <ul className="space-y-3">
            {lines.map(({ product, variant, quantity }) => (
              <li key={variant.id} className="flex justify-between gap-4">
                <span>
                  {product.name}, {variant.size}
                  {quantity > 1 && ` × ${quantity}`}
                </span>
                <span className="shrink-0">{money(product.price * quantity)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 flex justify-between border-t border-indigo-soft pt-5 text-xl font-semibold">
            <span>Total</span> <span>{money(total)}</span>
          </p>
          <p className="mt-3">Delivery is free. Pay in cash when it arrives.</p>
          <Link to="/bag" className="link mt-4 inline-block">
            Change your bag
          </Link>
        </section>
      </div>
    </div>
  );
}

export default function Checkout() {
  useTitle("Check out");
  return <Catalogue>{() => <CheckoutForm />}</Catalogue>;
}
