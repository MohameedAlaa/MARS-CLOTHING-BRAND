import { Link } from "react-router-dom";
import { Minus, Plus } from "lucide-react";
import Catalogue from "../components/Catalogue";
import Notice from "../components/ui/Notice";
import { useBag } from "../context/BagContext";
import { MAX_PER_SIZE, money } from "../lib/store";
import useTitle from "../hooks/useTitle";

function Line({ line: { product, variant, quantity } }) {
  const { setQuantity } = useBag();
  const most = Math.min(variant.stock, MAX_PER_SIZE);
  const step = "grid size-11 place-items-center hover:bg-mist-light disabled:text-mist";
  return (
    <li className="flex gap-4 border-t border-mist py-5 sm:gap-6">
      <Link to={`/product/${product.slug}`} className="shrink-0">
        <img src={product.images[0]} alt="" width="96" height="144" className="h-36 w-24 bg-mist-light object-cover" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap justify-between gap-x-6">
          <Link to={`/product/${product.slug}`} className="font-semibold hover:underline">
            {product.name}
          </Link>
          <p className="font-medium">{money(product.price * quantity)}</p>
        </div>
        <p className="text-ink-soft">
          {product.color}, size {variant.size}
        </p>
        {quantity > most && (
          <p className="mt-2 font-medium text-planet">
            {most === 0 ? "Sold out. Remove it to continue." : `Only ${most} left. Lower the quantity to continue.`}
          </p>
        )}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
          <div className="flex items-center rounded-none ring-1 ring-inset ring-ink-soft">
            <button
              type="button"
              onClick={() => setQuantity(variant.id, quantity > most ? most : quantity - 1)}
              disabled={quantity === 1 || most === 0}
              aria-label={`One less ${product.name}`}
              className={step}
            >
              <Minus size={18} aria-hidden="true" />
            </button>
            <span className="min-w-8 text-center" aria-live="polite">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity(variant.id, quantity + 1)}
              disabled={quantity >= most}
              aria-label={`One more ${product.name}`}
              className={step}
            >
              <Plus size={18} aria-hidden="true" />
            </button>
          </div>
          <button type="button" onClick={() => setQuantity(variant.id, 0)} className="link min-h-11">
            Remove<span className="sr-only"> {product.name}</span>
          </button>
        </div>
      </div>
    </li>
  );
}

function Contents() {
  const { lines, gone, total, setQuantity } = useBag();
  const blocked =
    gone.length > 0 || lines.some((l) => l.quantity > Math.min(l.variant.stock, MAX_PER_SIZE));

  if (!lines.length && !gone.length) {
    return (
      <div className="page page-top">
        <h1>Your bag is empty</h1>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/men" className="btn">
            Shop men
          </Link>
          <Link to="/women" className="btn">
            Shop women
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page page-top">
      <h1>Your bag</h1>
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_22rem] lg:gap-16">
        <div>
          {gone.length > 0 && (
            <div className="mb-6 flex flex-wrap items-center gap-4">
              <Notice className="flex-1">Something in your bag is no longer sold.</Notice>
              <button type="button" onClick={() => gone.forEach((id) => setQuantity(id, 0))} className="link">
                Remove it
              </button>
            </div>
          )}
          <ul>
            {lines.map((line) => (
              <Line key={line.variant.id} line={line} />
            ))}
          </ul>
        </div>
        <section aria-label="Total" className="self-start bg-mist-light p-6">
          <p className="flex items-baseline justify-between text-xl font-semibold">
            <span>Total</span> <span>{money(total)}</span>
          </p>
          <p className="mt-3">Delivery is free. Pay in cash when it arrives.</p>
          {blocked ? (
            <button type="button" disabled className="btn mt-6 w-full">
              Check out
            </button>
          ) : (
            <Link to="/checkout" className="btn mt-6 w-full">
              Check out
            </Link>
          )}
        </section>
      </div>
    </div>
  );
}

export default function Bag() {
  useTitle("Your bag");
  return <Catalogue>{() => <Contents />}</Catalogue>;
}
