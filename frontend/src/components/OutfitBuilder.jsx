import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { DEPARTMENTS, LAYERS, SIZES, photoAlt, price } from "../lib/store";
import SizePicker from "./SizePicker";

const SLOTS = LAYERS.filter((layer) => layer.slot);

/** Pick one piece per layer, from the skin out, and add the whole outfit at once. */
export default function OutfitBuilder({ products }) {
  const { add } = useCart();
  const [department, setDepartment] = useState("men");
  const [picks, setPicks] = useState({});
  const [left, setLeft] = useState({});
  const [size, setSize] = useState("M");

  const slots = useMemo(
    () =>
      SLOTS.map((slot) => ({
        ...slot,
        options: products.filter((p) => p.department === department && p.layer === slot.id),
      })).filter((slot) => slot.options.length),
    [products, department],
  );

  const outfit = slots.map((slot) => {
    const key = `${department}-${slot.id}`;
    const index = (picks[key] ?? 0) % slot.options.length;
    return { ...slot, key, index, product: slot.options[index], out: Boolean(left[key]) };
  });
  const worn = outfit.filter((slot) => !slot.out);
  const total = worn.reduce((sum, { product }) => sum + product.price, 0);

  const variantOf = (product, wanted) => product.variants.find((v) => v.size === wanted);
  const sizes = SIZES.map((s) => ({
    size: s,
    stock: worn.length ? Math.min(...worn.map(({ product }) => variantOf(product, s)?.stock ?? 0)) : 1,
  }));
  const available = sizes.find((s) => s.size === size)?.stock > 0;

  const step = ({ key, index, options }, by) =>
    setPicks((p) => ({ ...p, [key]: (index + by + options.length) % options.length }));

  return (
    <section aria-labelledby="outfit" className="page relative pb-20 pt-6 sm:pb-28">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <div>
          <h2 id="outfit" className="text-title">
            Build an outfit from the skin out
          </h2>
          <p className="soft mt-3 max-w-2xl text-lg">
            Choose a piece for each layer. Leave one out if you already have it.
          </p>
        </div>
        <div role="group" aria-label="Outfit for" className="flex rounded-full border border-ink/30 p-1">
          {Object.entries(DEPARTMENTS).map(([id, name]) => (
            <button
              key={id}
              type="button"
              aria-pressed={department === id}
              onClick={() => setDepartment(id)}
              className={`min-h-10 rounded-full px-5 font-medium transition-colors ${
                department === id ? "bg-ink text-white" : "hover:bg-haze"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <ol className="mt-8 grid grid-cols-2 gap-1 overflow-hidden rounded-2xl lg:grid-cols-4">
        {outfit.map((slot) => (
          <li key={slot.key} className="relative bg-haze" aria-label={slot.name}>
            <div className="aspect-[3/4] overflow-hidden sm:aspect-[2/3]">
              <img
                key={slot.product.id}
                src={slot.product.images[0]}
                alt={photoAlt(slot.product)}
                className={`h-full w-full animate-swap-in object-cover transition-opacity duration-200 ${
                  slot.out ? "opacity-25 grayscale" : ""
                }`}
              />
            </div>
            {slot.options.length > 1 && !slot.out && (
              <div className="absolute inset-x-2 top-[34%] flex justify-between">
                {[
                  [-1, ChevronLeft, "Previous"],
                  [1, ChevronRight, "Next"],
                ].map(([by, Icon, word]) => (
                  <button
                    key={by}
                    type="button"
                    onClick={() => step(slot, by)}
                    aria-label={`${word}: ${slot.name.toLowerCase()}`}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 transition-colors hover:bg-white"
                  >
                    <Icon size={20} strokeWidth={1.75} />
                  </button>
                ))}
              </div>
            )}
            <div className="flex min-h-40 flex-col bg-ink p-4 text-white sm:min-h-36">
              <p className="text-sm text-white/70">{slot.slot}</p>
              <Link
                to={`/product/${slot.product.slug}`}
                className="mt-1 font-semibold leading-snug underline-offset-4 hover:underline"
              >
                {slot.product.name}, {slot.product.color.toLowerCase()}
              </Link>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 pt-2">
                <span className={`tabular-nums ${slot.out ? "text-white/60 line-through" : ""}`}>
                  {price(slot.product.price)}
                </span>
                <button
                  type="button"
                  onClick={() => setLeft((l) => ({ ...l, [slot.key]: !l[slot.key] }))}
                  className="py-1 text-sm underline decoration-white/40 underline-offset-4 hover:decoration-white"
                >
                  {slot.out ? "Put back" : "Leave out"}
                  <span className="sr-only"> {slot.product.name}</span>
                </button>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
        <SizePicker sizes={sizes} value={size} onChange={setSize} name="outfit-size" />
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <p className="wide text-2xl tabular-nums" aria-live="polite">
            {price(total)}
          </p>
          <button
            type="button"
            className="btn-main"
            disabled={!worn.length || !available}
            onClick={() =>
              add(worn.map(({ product }) => ({ product, variant: variantOf(product, size) })))
            }
          >
            {worn.length === 1 ? "Add 1 piece to bag" : `Add ${worn.length} pieces to bag`}
          </button>
        </div>
      </div>
    </section>
  );
}
