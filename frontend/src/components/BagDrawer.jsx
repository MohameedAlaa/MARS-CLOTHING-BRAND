import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { price } from "../lib/store";
import BagLine from "./BagLine";
import Drawer from "./ui/Drawer";

export default function BagDrawer() {
  const { lines, open, setOpen, total, blocked, refresh } = useCart();
  const close = () => setOpen(false);

  useEffect(() => {
    // If this fails the saved prices stay, and checkout checks them again.
    if (open) refresh().catch(() => {});
  }, [open, refresh]);

  return (
    <Drawer open={open} onClose={close} title="Your bag">
      {lines.length === 0 ? (
        <div className="px-6 py-6">
          <p className="soft">Nothing in it yet.</p>
          <div className="mt-6 flex gap-3">
            <Link to="/men" onClick={close} className="btn-line">
              Shop men
            </Link>
            <Link to="/women" onClick={close} className="btn-line">
              Shop women
            </Link>
          </div>
        </div>
      ) : (
        <>
          <ul className="flex-1 divide-y divide-ink-faint overflow-y-auto px-6">
            {lines.map((line) => (
              <BagLine key={line.variantId} line={line} />
            ))}
          </ul>
          <div className="border-t border-ink-faint px-6 py-5">
            <p className="flex justify-between text-lg font-semibold">
              <span>Total</span>
              <span className="tabular-nums">{price(total)}</span>
            </p>
            <p className="soft mt-1 text-sm">Free delivery. Pay in cash when it arrives.</p>
            {blocked ? (
              <p className="notice mt-4">Something in your bag has run out. Change it to continue.</p>
            ) : (
              <Link to="/checkout" onClick={close} className="btn-main mt-4 w-full">
                Check out
              </Link>
            )}
          </div>
        </>
      )}
    </Drawer>
  );
}
