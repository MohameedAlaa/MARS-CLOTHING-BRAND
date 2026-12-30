import { useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import BagLine from "../components/BagLine";
import Field from "../components/ui/Field";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import useSubmit from "../hooks/useSubmit";
import useTitle from "../hooks/useTitle";
import { GOVERNORATES } from "../lib/governorates";
import { price } from "../lib/store";
import storeService from "../services/storeService";

export default function Checkout() {
  useTitle("Check out");
  const navigate = useNavigate();
  const { user } = useAuth();
  const { lines, total, blocked, clear, refresh } = useCart();
  // The same id for every try with this bag, so a lost answer cannot order twice.
  const attempt = useRef({ bag: null, id: null });

  useEffect(() => {
    refresh().catch(() => {}); // the server checks again anyway
  }, [refresh]);

  const { busy, error, fields, submit } = useSubmit(async (form) => {
    const items = lines.map((l) => ({ variant_id: l.variantId, quantity: l.quantity }));
    const bag = JSON.stringify([items, form]);
    if (attempt.current.bag !== bag) attempt.current = { bag, id: crypto.randomUUID() };
    try {
      const order = await storeService.placeOrder({
        ...form,
        request_id: attempt.current.id,
        expected_total: total,
        items,
      });
      navigate("/order-placed", { replace: true, state: { order } });
      clear();
    } catch (err) {
      if (err.response?.status === 409) await refresh().catch(() => {});
      throw err;
    }
  });

  if (!lines.length) {
    return (
      <div className="page py-16">
        <h1 className="text-title">Your bag is empty</h1>
        <p className="soft mt-3 text-lg">Add something to it, then come back here to order.</p>
        <Link to="/" className="btn-main mt-8">
          Go to the store
        </Link>
      </div>
    );
  }

  return (
    <div className="page grid gap-x-20 gap-y-12 py-10 lg:grid-cols-[1.2fr_1fr] lg:py-14">
      <form onSubmit={submit} className="max-w-xl">
        <h1 className="text-title">Where should it go?</h1>
        {!user && (
          <p className="soft mt-3">
            You don&apos;t need an account.{" "}
            <Link to="/account" state={{ from: "/checkout" }} className="link text-ink">
              Sign in
            </Link>{" "}
            if you want this order saved in yours.
          </p>
        )}
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <Field
            key={user?.email}
            label="Full name"
            name="name"
            autoComplete="name"
            defaultValue={user?.name}
            required
            minLength={2}
            maxLength={80}
            error={fields.name}
          />
          <Field
            label="Mobile number"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            error={fields.phone}
            hint="The courier calls it. For example 01012345678"
          />
          <Field label="Governorate" name="governorate" as="select" required defaultValue="" error={fields.governorate}>
            <option value="" disabled>
              Choose one
            </option>
            {GOVERNORATES.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </Field>
          <Field
            className="sm:col-span-2"
            label="Address"
            name="address"
            autoComplete="street-address"
            required
            minLength={8}
            maxLength={300}
            error={fields.address}
            hint="Street, building, floor and flat"
          />
          <Field
            className="sm:col-span-2"
            label="Note for the courier (optional)"
            name="note"
            maxLength={300}
            error={fields.note}
          />
        </div>
        {error && (
          <p role="alert" className="notice mt-6">
            {error}
          </p>
        )}
        <button type="submit" disabled={busy || blocked} className="btn-main mt-8 w-full sm:w-auto">
          {busy ? "Placing your order…" : `Place order, ${price(total)}`}
        </button>
        <p className="soft mt-3">You pay the courier in cash.</p>
      </form>

      <section aria-labelledby="summary" className="lg:border-l lg:border-ink-faint lg:pl-12">
        <h2 id="summary" className="text-xl">
          Your bag
        </h2>
        <ul className="mt-2 divide-y divide-ink-faint">
          {lines.map((line) => (
            <BagLine key={line.variantId} line={line} />
          ))}
        </ul>
        <dl className="space-y-2 border-t border-ink-faint pt-5">
          <div className="flex justify-between">
            <dt>Delivery</dt>
            <dd>Free</dd>
          </div>
          <div className="flex justify-between text-lg font-semibold">
            <dt>Total</dt>
            <dd className="tabular-nums">{price(total)}</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
