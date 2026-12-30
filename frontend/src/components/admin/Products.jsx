import { useState } from "react";
import { useCatalogue } from "../../context/CatalogueContext";
import useLoad from "../../hooks/useLoad";
import { errorMessage } from "../../lib/errors";
import { DEPARTMENTS } from "../../lib/store";
import adminService from "../../services/adminService";
import Notice from "../ui/Notice";
import { PageLoader } from "../ui/Spinner";

function Row({ product, onSaved }) {
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const small = "input !min-h-11 !w-24";

  const submit = async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    // Only stock that was edited is sent, so a sale made meanwhile is not undone.
    const stock = Object.fromEntries(
      product.variants
        .filter((v) => Number(form.get(`stock-${v.id}`)) !== v.stock)
        .map((v) => [v.id, Number(form.get(`stock-${v.id}`))]),
    );
    setBusy(true);
    setError("");
    try {
      await adminService.editProduct(product.id, {
        price: Number(form.get("price")),
        active: form.has("active"),
        stock,
      });
      setSaved(true);
      onSaved();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <li className="border-t border-sky py-6">
      <form onSubmit={submit} onChange={() => setSaved(false)} className="flex flex-wrap items-end gap-x-5 gap-y-4">
        <img src={product.images[0]} alt="" width="64" height="96" loading="lazy" className="h-24 w-16 bg-sky-light object-cover" />
        <div className="min-w-52 flex-1 self-center">
          <h3>{product.name}</h3>
          <p className="text-indigo-soft">
            {DEPARTMENTS[product.department]}, {product.color}
          </p>
        </div>
        <label>
          <span className="block text-sm">Price, EGP</span>
          <input name="price" type="number" required min="1" max="1000000" defaultValue={product.price} className={small} />
        </label>
        <fieldset className="flex flex-wrap gap-2">
          <legend className="sr-only">Stock</legend>
          {product.variants.map((v) => (
            <label key={v.id}>
              <span className="block text-sm">
                {v.size} <span className="sr-only">in stock</span>
              </span>
              <input
                key={v.stock}
                name={`stock-${v.id}`}
                type="number"
                required
                min="0"
                max="10000"
                defaultValue={v.stock}
                className={`${small} !w-20`}
              />
            </label>
          ))}
        </fieldset>
        <label className="flex min-h-11 items-center gap-2">
          <input name="active" type="checkbox" defaultChecked={product.active} className="size-5 accent-indigo" />
          On sale in the store
        </label>
        <button type="submit" disabled={busy} className="btn min-w-24">
          {saved ? "Saved" : "Save"}
        </button>
      </form>
      <Notice className="mt-4">{error}</Notice>
    </li>
  );
}

export default function Products() {
  const { data: products, error, reload } = useLoad(adminService.products);
  const { reload: reloadStore } = useCatalogue();

  if (!products) {
    return error ? <Notice onRetry={reload}>{errorMessage(error)}</Notice> : <PageLoader label="Loading products" />;
  }
  return (
    <>
      <p className="mb-6">The boxes under S, M, L and XL are how many you have in each size.</p>
      <ul>
        {products.map((product) => (
          <Row
            key={product.id}
            product={product}
            onSaved={() => {
              reload();
              reloadStore();
            }}
          />
        ))}
      </ul>
    </>
  );
}
