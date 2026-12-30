import { Link, useSearchParams } from "react-router-dom";
import Catalogue from "../components/Catalogue";
import ProductCard from "../components/ProductCard";
import { DEPARTMENTS, LAYERS } from "../lib/store";
import useTitle from "../hooks/useTitle";

function matches(product, words) {
  const layer = LAYERS.find((l) => l.id === product.layer).label;
  const about = `${product.name} ${product.color} ${layer}`.toLowerCase();
  // "men" is a department here, never a part of "women". "Jackets" also finds a jacket.
  return words.every((word) =>
    word in DEPARTMENTS
      ? product.department === word
      : about.includes(word) || about.includes(word.replace(/s$/, "")),
  );
}

export default function Search() {
  const [params] = useSearchParams();
  const query = (params.get("q") ?? "").trim();
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  useTitle(`Search: ${query}`);

  return (
    <Catalogue>
      {(products) => {
        const found = words.length ? products.filter((p) => matches(p, words)) : [];
        return (
          <div className="page page-top">
            <h1 className="break-words">
              {found.length
                ? `${found.length} ${found.length === 1 ? "piece" : "pieces"} for “${query}”`
                : `Nothing found for “${query}”`}
            </h1>
            {found.length ? (
              <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-4">
                {found.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <p className="mt-6">
                Try a colour or a type of clothing, or look through everything for{" "}
                <Link to="/men" className="link">
                  men
                </Link>{" "}
                or{" "}
                <Link to="/women" className="link">
                  women
                </Link>
                .
              </p>
            )}
          </div>
        );
      }}
    </Catalogue>
  );
}
