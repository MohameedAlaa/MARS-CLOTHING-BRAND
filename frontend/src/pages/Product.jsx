import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import Catalogue from "../components/Catalogue";
import { ProductPhoto } from "../components/Photo";
import ProductCard from "../components/ProductCard";
import SizePicker from "../components/SizePicker";
import { useBag } from "../context/BagContext";
import { DEPARTMENTS, LAYERS, MAX_PER_SIZE, money, soldOut } from "../lib/store";
import useTitle from "../hooks/useTitle";
import NotFound from "./NotFound";

const GOES_WITH = {
  base: ["mid", "outer", "bottoms"],
  mid: ["base", "outer", "bottoms"],
  outer: ["base", "mid", "bottoms"],
  bottoms: ["base", "mid", "outer"],
  dress: ["outer"],
};

/** One piece from each other layer first, then the rest. */
function companions(product, products) {
  const racks = GOES_WITH[product.layer].map((layer) =>
    products.filter((p) => p.department === product.department && p.layer === layer),
  );
  return [...racks.map((rack) => rack[0]), ...racks.flatMap((rack) => rack.slice(1))]
    .filter(Boolean)
    .slice(0, 4);
}

function Details({ product, products }) {
  const { add, quantityOf } = useBag();
  const [size, setSize] = useState("");
  const [message, setMessage] = useState("");
  const variant = product.variants.find((v) => v.size === size);
  const layer = LAYERS.find((l) => l.id === product.layer);
  const single = product.images.length === 1;
  // Photos go two to a row. An odd number ends with a row of three.
  const pairs = product.images.length - (product.images.length % 2 ? 3 : 0);
  const others = companions(product, products);
  useTitle(product.name);

  const addToBag = () => {
    if (!variant) return setMessage("Choose a size first.");
    if (quantityOf(variant.id) >= Math.min(variant.stock, MAX_PER_SIZE))
      return setMessage(`Your bag already has all we can sell you in ${size}.`);
    setMessage("");
    add([variant], [product.name]);
  };

  return (
    <div className="page page-top">
      <nav aria-label="Breadcrumb" className="mb-6">
        <Link to={`/${product.department}`} className="link">
          {DEPARTMENTS[product.department]}
        </Link>
        <span aria-hidden="true" className="mx-2">
          /
        </span>
        <Link to={`/${product.department}?layer=${product.layer}`} className="link">
          {layer.label}
        </Link>
      </nav>

      <div className="grid gap-8 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16">
        {/* On phones the photos are a strip to swipe; on wide screens, a contact sheet. */}
        <ul
          aria-label="Photos"
          tabIndex={single ? undefined : 0}
          className={`-mx-4 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 md:mx-0 md:grid md:overflow-visible md:px-0 ${single ? "md:max-w-lg" : "md:grid-cols-6"}`}
        >
          {product.images.map((src, i) => (
            <li
              key={src}
              className={`snap-center ${single ? "w-full" : "w-[82%] shrink-0 md:w-auto"} ${i >= pairs ? "md:col-span-2" : "md:col-span-3"}`}
            >
              <ProductPhoto
                src={src}
                style={i === 0 ? { viewTransitionName: `photo-${product.id}` } : undefined}
                eager={i < 2}
                alt={`${product.name} in ${product.color.toLowerCase()}, photo ${i + 1} of ${product.images.length}`}
              />
            </li>
          ))}
        </ul>

        <div className="md:sticky md:top-28 md:self-start">
          <h1 className="!text-3xl lg:!text-5xl">{product.name}</h1>
          <p className="mt-3 text-lg">{product.color}</p>
          <p className="mt-1 text-xl">{money(product.price)}</p>
          <p className="mt-6 max-w-prose leading-relaxed">{product.description}</p>
          <div className="mt-8">
            <SizePicker
              options={product.variants.map((v) => ({ size: v.size, available: v.stock > 0 }))}
              value={size}
              onChange={(value) => {
                setSize(value);
                setMessage("");
              }}
            />
            {variant && variant.stock <= 3 && <p className="mt-3 font-medium">Only {variant.stock} left in {size}</p>}
          </div>
          <button type="button" onClick={addToBag} disabled={soldOut(product)} className="btn mt-6 w-full">
            {soldOut(product) ? "Sold out" : "Add to bag"}
          </button>
          <p role="status" className="mt-3 min-h-6 font-medium text-planet">
            {message}
          </p>
          <p className="mt-2 border-t border-mist pt-5">Pay in cash when your order arrives.</p>
        </div>
      </div>

      {others.length > 0 && (
        <section className="mt-20">
          <h2>Wear it with</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-4 lg:gap-x-4">
            {others.map((other) => (
              <ProductCard key={other.id} product={other} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default function Product() {
  const { slug } = useParams();
  return (
    <Catalogue>
      {(products) => {
        const product = products.find((p) => p.slug === slug);
        return product ? <Details key={slug} product={product} products={products} /> : <NotFound />;
      }}
    </Catalogue>
  );
}
