import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import storeService from "../services/storeService";

const KEY = "mars_bag";
export const MAX_PER_SIZE = 10;

const CartContext = createContext(null);

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(saved) ? saved.filter((line) => line?.variantId && line.quantity > 0) : [];
  } catch {
    return [];
  }
}

const most = (line) => Math.min(line.stock, MAX_PER_SIZE);

/** The bag. It lives in this browser; the server checks price and stock again at checkout. */
export function CartProvider({ children }) {
  const [lines, setLines] = useState(load);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(lines));
  }, [lines]);

  // Another tab changed the bag.
  useEffect(() => {
    const sync = (event) => event.key === KEY && setLines(load());
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  /** @param {{ product: object, variant: object }[]} picks */
  const add = useCallback((picks) => {
    setLines((current) => {
      const next = [...current];
      for (const { product, variant } of picks) {
        const at = next.findIndex((line) => line.variantId === variant.id);
        const line = {
          variantId: variant.id,
          slug: product.slug,
          name: product.name,
          color: product.color,
          size: variant.size,
          image: product.images[0],
          price: product.price,
          stock: variant.stock,
          quantity: (next[at]?.quantity ?? 0) + 1,
        };
        line.quantity = Math.min(line.quantity, most(line));
        if (at >= 0) next[at] = line;
        else next.push(line);
      }
      return next;
    });
    setOpen(true);
  }, []);

  const setQuantity = useCallback((variantId, quantity) => {
    setLines((current) =>
      current
        .map((line) =>
          line.variantId === variantId
            ? { ...line, quantity: Math.min(quantity, Math.max(most(line), 1)) }
            : line,
        )
        .filter((line) => line.quantity > 0),
    );
  }, []);

  const clear = useCallback(() => setLines([]), []);

  /** Bring saved prices and stock up to date. Something no longer sold gets stock 0. */
  const refresh = useCallback(async () => {
    const products = await storeService.getProducts();
    const sizes = new Map(
      products.flatMap((product) => product.variants.map((v) => [v.id, { product, variant: v }])),
    );
    setLines((current) =>
      current.map((line) => {
        const now = sizes.get(line.variantId);
        return now
          ? { ...line, price: now.product.price, stock: now.variant.stock }
          : { ...line, stock: 0 };
      }),
    );
  }, []);

  const value = useMemo(
    () => ({
      lines,
      open,
      setOpen,
      add,
      setQuantity,
      clear,
      refresh,
      count: lines.reduce((sum, line) => sum + line.quantity, 0),
      total: lines.reduce((sum, line) => sum + line.quantity * line.price, 0),
      blocked: lines.some((line) => line.quantity > line.stock),
    }),
    [lines, open, add, setQuantity, clear, refresh],
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
}
