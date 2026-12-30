import { useSearchParams } from "react-router-dom";
import Messages from "../components/admin/Messages";
import Orders from "../components/admin/Orders";
import Products from "../components/admin/Products";
import useTitle from "../hooks/useTitle";

const VIEWS = {
  orders: ["Orders", Orders],
  products: ["Prices and stock", Products],
  messages: ["Messages", Messages],
};

export default function Admin() {
  const [params, setParams] = useSearchParams();
  const current = VIEWS[params.get("view")] ? params.get("view") : "orders";
  const [title, View] = VIEWS[current];
  useTitle(title);

  return (
    <div className="page page-top">
      <nav aria-label="Store management" className="mb-10 flex flex-wrap gap-x-8 gap-y-2">
        {Object.entries(VIEWS).map(([id, [label]]) => (
          <button
            key={id}
            type="button"
            aria-current={current === id ? "page" : undefined}
            onClick={() => setParams({ view: id })}
            className={`min-h-11 font-semibold decoration-planet decoration-[3px] underline-offset-8 hover:underline ${current === id ? "underline" : ""}`}
          >
            {label}
          </button>
        ))}
      </nav>
      <h1 className="mb-8">{title}</h1>
      <View />
    </div>
  );
}
