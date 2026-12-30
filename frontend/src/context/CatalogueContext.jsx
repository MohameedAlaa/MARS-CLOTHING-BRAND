import { createContext, useContext, useMemo } from "react";
import useLoad from "../hooks/useLoad";
import storeService from "../services/storeService";

const CatalogueContext = createContext(null);

/** The whole range, loaded once and shared, so prices and stock agree on every page. */
export function CatalogueProvider({ children }) {
  const { data, error, loading, reload } = useLoad(storeService.products);
  const value = useMemo(
    () => ({ products: data, error, loading, reload }),
    [data, error, loading, reload],
  );
  return <CatalogueContext.Provider value={value}>{children}</CatalogueContext.Provider>;
}

export function useCatalogue() {
  const context = useContext(CatalogueContext);
  if (!context) throw new Error("useCatalogue must be used within a CatalogueProvider");
  return context;
}
