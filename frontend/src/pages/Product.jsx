import { Fragment, useCallback, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ProductGrid } from "../components/ProductCard";
import SizePicker from "../components/SizePicker";
import LoadError from "../components/ui/LoadError";
import { useCart } from "../context/CartContext";
import useLoad from "../hooks/useLoad";
import useTitle from "../hooks/useTitle";
import { DEPARTMENTS, photoAlt, price } from "../lib/store";
import storeService from "../services/storeService";
import NotFound from "./NotFound";

const loadAll = () => storeService.getProducts();

function Buy({ product }) {
  const { add } = useCart();
  const [size, setSize] = useState(null);
  const [asked, setAsked] = useState(false);
  const variant = product.variants.find((v) => v.size === size);
  const soldOut = product.variants.every((v) => v.stock === 0);

  let note = null;
  if (asked && !size) note = "Choose a size first";
  else if (variant && variant.stock <= 3) note = `Only ${variant.stock} left in ${size}`;

  return (
    <div className="mt-8">
      <p className="mb-3 font-medium">Size</p>
      <SizePicker sizes={product.variants} value={size} onChange={setSize} name="size" />
      <p role="status" className="mt-2 min-h-6 text-planet-deep">
        {note}
      </p>
      <button
        type="button"
        disabled={soldOut}
        onClick={() => (variant ? add([{ product, variant }]) : setAsked(true))}
        className="btn-main mt-2 w-full"
      >
        {soldOut ? "Sold out" : "Add to bag"}
      </button>
    </div>
  );
}

export default function Product() {
  const { slug } = useParams();
  const load = useCallback(() => storeService.getProduct(slug), [slug]);
  const { data, error, reload } = useLoad(load);
  const { data: all } = useLoad(loadAll);
  const product = data?.slug === slug ? data : null;
  useTitle(product?.name);

  // One piece for each of the other layers.
  const goesWith = useMemo(() => {
    if (!product || !all) return null;
    const others = all.filter((p) => p.department === product.department && p.layer !== product.layer);
    const firsts = others.filter((p, i) => others.findIndex((o) => o.layer === p.layer) === i);
    return [...firsts, ...others.filter((p) => !firsts.includes(p))].slice(0, 4);
  }, [product, all]);

  if (error?.response?.status === 404) return <NotFound what="This product isn't in the store" />;
  if (error && !product) {
    return (
      <div className="page">
        <LoadError error={error} onRetry={reload} />
      </div>
    );
  }
  if (!product) {
    return (
      <div className="page grid min-h-[80vh] gap-10 py-8 lg:grid-cols-[1.4fr_1fr]" aria-busy="true">
        <div className="aspect-[2/3] rounded bg-haze" />
      </div>
    );
  }

  const several = product.images.length > 1;
  return (
    <>
      <div className="page grid gap-x-16 gap-y-8 py-6 lg:grid-cols-[1.4fr_1fr] lg:py-10">
        <div
          tabIndex={several ? 0 : undefined}
          role="group"
          aria-label="Photos"
          className={
            several
              ? "-mx-5 flex snap-x snap-mandatory gap-1 overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-2 lg:gap-2 lg:overflow-visible lg:px-0"
              : "max-w-xl"
          }
        >
          {product.images.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={i === 0 ? photoAlt(product) : `${photoAlt(product)}, photo ${i + 1}`}
              loading={i < 2 ? "eager" : "lazy"}
              className={`aspect-[2/3] rounded bg-haze object-cover ${
                several ? "w-[78vw] shrink-0 snap-center sm:w-[45vw] lg:w-full" : "w-full"
              }`}
            />
          ))}
        </div>

        <div>
          <div className="lg:sticky lg:top-28">
            <Link to={`/${product.department}`} className="link">
              {DEPARTMENTS[product.department]}
            </Link>
            <h1 className="mt-4 text-title">
              {/* Keeps hyphenated words like "roll-neck" on one line */}
              {product.name.split(" ").map((word, i) => (
                <Fragment key={i}>
                  {i > 0 && " "}
                  <span className="whitespace-nowrap">{word}</span>
                </Fragment>
              ))}
            </h1>
            <p className="soft mt-2 text-lg">{product.color}</p>
            <p className="mt-4 text-2xl font-medium tabular-nums">{price(product.price)}</p>
            <Buy key={product.id} product={product} />
            <p className="mt-8 max-w-prose text-lg leading-relaxed">{product.description}</p>
            <ul className="soft mt-6 space-y-1">
              <li>Free delivery</li>
              <li>Pay in cash when it arrives</li>
            </ul>
          </div>
        </div>
      </div>

      {goesWith?.length > 0 && (
        <section className="page pb-24 pt-14" aria-labelledby="with">
          <h2 id="with" className="mb-8 text-title">
            Wear it with
          </h2>
          <ProductGrid products={goesWith} />
        </section>
      )}
    </>
  );
}
