import { useSearchParams } from "react-router-dom";
import Catalogue from "../components/Catalogue";
import ProductCard from "../components/ProductCard";
import { DEPARTMENTS, LAYERS } from "../lib/store";
import useTitle from "../hooks/useTitle";

const SORTS = {
  "price-low": (a, b) => a.price - b.price,
  "price-high": (a, b) => b.price - a.price,
};

export default function Shop({ department }) {
  const [params, setParams] = useSearchParams();
  const layer = params.get("layer") ?? "";
  const sort = params.get("sort") ?? "";
  useTitle(DEPARTMENTS[department]);

  const choose = (name, value) =>
    setParams(
      (now) => {
        if (value) now.set(name, value);
        else now.delete(name);
        return now;
      },
      { replace: true, preventScrollReset: true },
    );

  return (
    <Catalogue>
      {(products) => {
        const range = products.filter((p) => p.department === department);
        const layers = LAYERS.filter((l) => range.some((p) => p.layer === l.id));
        const shown = range.filter((p) => !layer || p.layer === layer);
        if (SORTS[sort]) shown.sort(SORTS[sort]);

        return (
          <div className="page page-top">
            <h1>{DEPARTMENTS[department]}</h1>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
              <div role="group" aria-label="Filter by layer" className="flex flex-wrap gap-3">
                {[{ id: "", label: "Everything" }, ...layers].map(({ id, label }) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={layer === id}
                    onClick={() => choose("layer", id)}
                    className={`choice ${layer === id ? "choice-on" : ""}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <label className="flex items-center gap-3">
                <span className="shrink-0">Sort by</span>
                <select value={sort} onChange={(e) => choose("sort", e.target.value)} className="input !w-auto">
                  <option value="">Featured</option>
                  <option value="price-low">Lowest price</option>
                  <option value="price-high">Highest price</option>
                </select>
              </label>
            </div>
            <p role="status" className="mt-6 text-indigo-soft">
              {shown.length === 1 ? "1 piece" : `${shown.length} pieces`}
            </p>
            {shown.length ? (
              <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-4">
                {shown.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <p className="mt-4">
                Nothing here at the moment.{" "}
                <button type="button" onClick={() => setParams({})} className="link">
                  Show everything
                </button>
              </p>
            )}
          </div>
        );
      }}
    </Catalogue>
  );
}
