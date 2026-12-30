import { Link, useViewTransitionState } from "react-router-dom";
import { money, soldOut } from "../lib/store";
import { ProductPhoto } from "./Photo";

export default function ProductCard({ product }) {
  const { slug, name, color, price, images } = product;
  // The photo travels between this card and the product's page.
  const travelling = useViewTransitionState(`/product/${slug}`);
  return (
    <Link to={`/product/${slug}`} viewTransition className="group block">
      <div
        className="uncover relative overflow-hidden"
        style={travelling ? { viewTransitionName: `photo-${product.id}` } : undefined}
      >
        <ProductPhoto
          src={images[0]}
          alt={`${name} in ${color.toLowerCase()}`}
          className="transition-transform duration-1000 ease-glide group-hover:scale-105"
        />
        {images[1] && (
          <ProductPhoto
            src={images[1]}
            className="absolute inset-0 scale-110 opacity-0 transition duration-1000 ease-glide group-hover:scale-100 group-hover:opacity-100"
          />
        )}
        {soldOut(product) && (
          <span className="absolute bottom-0 left-0 bg-white px-3 py-1.5 font-medium">Sold out</span>
        )}
      </div>
      <h3 className="mt-4 leading-snug">{name}</h3>
      <p className="text-ink-soft">{color}</p>
      <p className="mt-1">{money(price)}</p>
    </Link>
  );
}
