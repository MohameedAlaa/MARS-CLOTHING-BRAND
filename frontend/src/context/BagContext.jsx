import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { MAX_PER_SIZE } from "../lib/store";
import { useCatalogue } from "./CatalogueContext";

const BagContext = createContext(null);
const KEY = "mars_bag";

function read() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return Object.fromEntries(
      Object.entries(saved ?? {}).filter(([id, n]) => Number(id) > 0 && Number.isInteger(n) && n > 0),
    );
  } catch {
    return {};
  }
}

/** Holds only size ids and quantities. Names, prices and stock always come from the catalogue. */
export function BagProvider({ children }) {
  const { products } = useCatalogue();
  const [bag, setBag] = useState(read);
  const [added, setAdded] = useState(null); // products just added, for the confirmation

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(bag));
  }, [bag]);

  // Keep other open tabs in step.
  useEffect(() => {
    const sync = (event) => event.key === KEY && setBag(read());
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  const setQuantity = useCallback((id, quantity) => {
    setBag(({ [id]: _, ...rest }) => (quantity > 0 ? { ...rest, [id]: quantity } : rest));
  }, []);

  const add = useCallback((variants, names) => {
    setBag((bag) => {
      const next = { ...bag };
      for (const v of variants)
        next[v.id] = Math.min((next[v.id] ?? 0) + 1, v.stock, MAX_PER_SIZE);
      return next;
    });
    setAdded({ names, at: Date.now() });
  }, []);

  const clear = useCallback(() => setBag({}), []);
  const dismiss = useCallback(() => setAdded(null), []);

  const value = useMemo(() => {
    const lines = (products ?? []).flatMap((product) =>
      product.variants
        .filter((variant) => bag[variant.id])
        .map((variant) => ({ product, variant, quantity: bag[variant.id] })),
    );
    const known = new Set(lines.map((line) => String(line.variant.id)));
    return {
      lines,
      gone: products ? Object.keys(bag).filter((id) => !known.has(id)) : [],
      count: Object.values(bag).reduce((sum, n) => sum + n, 0),
      total: lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0),
      quantityOf: (id) => bag[id] ?? 0,
      added,
      add,
      setQuantity,
      clear,
      dismiss,
    };
  }, [products, bag, added, add, setQuantity, clear, dismiss]);

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag() {
  const context = useContext(BagContext);
  if (!context) throw new Error("useBag must be used within a BagProvider");
  return context;
}
