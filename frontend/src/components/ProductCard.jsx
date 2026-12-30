import { Link } from "react-router-dom";
import { photoAlt, price } from "../lib/store";

export default function ProductCard({ product, eager = false }) {
  const soldOut = product.variants.every((v) => v.stock === 0);
  return (
    <article className="group relative">
      <div className="aspect-[2/3] overflow-hidden rounded bg-haze">
        <img
          src={product.images[0]}
          alt={photoAlt(product)}
          loading={eager ? "eager" : "lazy"}
          className={`h-full w-full object-cover ${soldOut ? "opacity-60" : ""}`}
        />
      </div>
      <h3 className="mt-3 leading-snug">
        <Link
          to={`/product/${product.slug}`}
          className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
        >
          {product.name}
        </Link>
      </h3>
      <p className="soft">{product.color}</p>
      <p className="mt-1 font-medium tabular-nums">{soldOut ? "Sold out" : price(product.price)}</p>
    </article>
  );
}

export function ProductGrid({ products, eager = 0 }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
      {products
        ? products.map((product, i) => (
            <li key={product.id}>
              <ProductCard product={product} eager={i < eager} />
            </li>
          ))
        : Array.from({ length: 4 }, (_, i) => (
            <li key={i} aria-hidden="true">
              <div className="aspect-[2/3] rounded bg-haze" />
              <div className="mt-4 h-4 w-3/4 rounded bg-haze" />
            </li>
          ))}
    </ul>
  );
}
