import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { ProductGrid } from "../components/ProductCard";
import LoadError from "../components/ui/LoadError";
import useLoad from "../hooks/useLoad";
import useTitle from "../hooks/useTitle";
import { DEPARTMENTS, LAYERS } from "../lib/store";
import storeService from "../services/storeService";

const SORTS = { featured: "Featured", "price-low": "Lowest price", "price-high": "Highest price" };

/** One department, or the search results when no department is given. */
export default function Shop({ department }) {
  const [params, setParams] = useSearchParams();
  const q = department ? "" : (params.get("q") ?? "");
  const sort = params.get("sort") in SORTS ? params.get("sort") : "featured";
  const layer = LAYERS.find(({ id }) => id === params.get("layer"))?.id;

  const load = useCallback(
    () => storeService.getProducts({ department, q: q || undefined, sort }),
    [department, q, sort],
  );
  const { data, error, reload } = useLoad(load);

  const title = department ? DEPARTMENTS[department] : q ? `Results for “${q}”` : "Everything";
  useTitle(title);

  const set = (name, value) =>
    setParams(
      (current) => {
        if (value) current.set(name, value);
        else current.delete(name);
        return current;
      },
      { replace: true, preventScrollReset: true },
    );

  // Answers from the previous department stay in `data` until the new ones arrive.
  const products = data?.every((p) => !department || p.department === department) ? data : null;
  const layers = LAYERS.filter(({ id }) => products?.some((p) => p.layer === id));
  const shown = products?.filter((p) => !layer || p.layer === layer);

  return (
    <div className="page py-10 sm:py-14">
      <h1 className="text-display">{title}</h1>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div role="group" aria-label="Layer" className="-mx-1 flex min-h-11 flex-wrap gap-2">
          {layers.length > 1 &&
            [{ id: undefined, name: "All" }, ...layers].map(({ id, name }) => (
              <button
                key={name}
                type="button"
                aria-pressed={layer === id}
                onClick={() => set("layer", id)}
                className={`min-h-11 rounded-full border px-4 font-medium transition-colors ${
                  layer === id ? "border-ink bg-ink text-white" : "border-ink/30 hover:border-ink"
                }`}
              >
                {name}
              </button>
            ))}
        </div>
        <label className="flex items-center gap-2">
          <span className="soft">Sort by</span>
          <select
            value={sort}
            onChange={(e) => set("sort", e.target.value === "featured" ? "" : e.target.value)}
            className="min-h-11 rounded-lg bg-white pr-2 font-medium"
          >
            {Object.entries(SORTS).map(([id, name]) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-8">
        {error ? (
          <LoadError error={error} onRetry={reload} />
        ) : shown?.length === 0 ? (
          <p className="max-w-md py-10 text-lg">
            {q
              ? "Nothing matches. Try one word, like jacket, or a color, like navy."
              : "Nothing here at the moment."}
          </p>
        ) : (
          <ProductGrid products={shown} eager={4} />
        )}
      </div>
    </div>
  );
}
