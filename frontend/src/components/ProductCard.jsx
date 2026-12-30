import { Link } from "react-router-dom";
import { money, soldOut } from "../lib/store";
import { ProductPhoto } from "./Photo";

export default function ProductCard({ product }) {
  const { slug, name, color, price, images } = product;
  return (
    <Link to={`/product/${slug}`} className="group block">
      <div className="relative overflow-hidden">
        <ProductPhoto src={images[0]} alt={`${name} in ${color.toLowerCase()}`} />
        {images[1] && (
          <ProductPhoto
            src={images[1]}
            className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
          />
        )}
        {soldOut(product) && (
          <span className="absolute bottom-0 left-0 bg-white px-3 py-1.5 font-medium">Sold out</span>
        )}
      </div>
      <h3 className="mt-3 leading-snug group-hover:underline group-hover:decoration-rim group-hover:decoration-2 group-hover:underline-offset-4">
        {name}
      </h3>
      <p className="text-indigo-soft">{color}</p>
      <p className="mt-1 font-medium">{money(price)}</p>
    </Link>
  );
}
