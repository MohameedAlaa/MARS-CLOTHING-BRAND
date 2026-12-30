import { Minus, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { MAX_PER_SIZE, useCart } from "../context/CartContext";
import { price } from "../lib/store";

export default function BagLine({ line }) {
  const { setQuantity, setOpen } = useCart();
  const { variantId, quantity, stock } = line;
  const label = `${line.name}, size ${line.size}`;

  let problem = null;
  if (stock === 0) problem = "Sold out. Remove it to continue.";
  else if (quantity > stock) problem = `Only ${stock} left. Lower the number to continue.`;

  return (
    <li className="flex gap-4 py-5">
      <img src={line.image} alt="" className="h-32 w-[5.35rem] shrink-0 rounded bg-haze object-cover" />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex justify-between gap-4">
          <Link
            to={`/product/${line.slug}`}
            onClick={() => setOpen(false)}
            className="font-semibold leading-snug underline-offset-4 hover:underline"
          >
            {line.name}
          </Link>
          <span className="shrink-0 font-medium tabular-nums">{price(line.price * quantity)}</span>
        </div>
        <p className="soft">
          {line.color}, size {line.size}
        </p>
        {problem && <p className="mt-1 text-sm text-planet-deep">{problem}</p>}
        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex items-center rounded-full border border-ink/30">
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-haze disabled:opacity-40"
              onClick={() => setQuantity(variantId, quantity - 1)}
              disabled={quantity <= 1}
              aria-label={`One less ${label}`}
            >
              <Minus size={16} />
            </button>
            <span className="w-6 text-center tabular-nums" aria-live="polite">
              {quantity}
            </span>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-haze disabled:opacity-40"
              onClick={() => setQuantity(variantId, quantity + 1)}
              disabled={quantity >= Math.min(stock, MAX_PER_SIZE)}
              aria-label={`One more ${label}`}
            >
              <Plus size={16} />
            </button>
          </div>
          <button
            type="button"
            className="link px-1 py-2 text-sm"
            onClick={() => setQuantity(variantId, 0)}
            aria-label={`Remove ${label}`}
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}
