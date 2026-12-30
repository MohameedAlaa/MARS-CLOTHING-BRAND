import { Link } from "react-router-dom";
import OutfitBuilder from "../components/OutfitBuilder";
import { ProductGrid } from "../components/ProductCard";
import LoadError from "../components/ui/LoadError";
import useLoad from "../hooks/useLoad";
import useTitle from "../hooks/useTitle";
import storeService from "../services/storeService";

const photo = (name) => ({
  src: `/img/${name}-2200.webp`,
  srcSet: `/img/${name}-1000.webp 1000w, /img/${name}-2200.webp 2200w`,
});

const loadProducts = () => storeService.getProducts();

/* A few from each side of the store, most photographed first. */
const pickFeatured = (products) =>
  ["men", "women"].flatMap((d) =>
    products
      .filter((p) => p.department === d && p.layer !== "bottoms")
      .sort((a, b) => b.images.length - a.images.length)
      .slice(0, 4),
  );

export default function Home() {
  useTitle();
  const { data: products, error, reload } = useLoad(loadProducts);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#b9bfc4]">
        <img
          {...photo("hero")}
          sizes="100vw"
          alt="Three people in long grey coats sitting on a sand dune"
          fetchpriority="high"
          className="hero-photo absolute inset-x-0 bottom-0 -z-10 h-[62%] w-full object-cover object-[78%_0%] sm:h-full sm:object-[72%_30%]"
        />
        <div className="page flex min-h-[min(50rem,calc(100svh-4.5rem))] sm:min-h-[min(46rem,calc(100svh-4.5rem))] flex-col justify-start pb-48 pt-12 sm:pt-20">
          <h1 className="max-w-[11ch] text-display">Dressed for a cold planet</h1>
          <p className="mt-5 max-w-xs text-lg font-medium sm:max-w-sm sm:text-xl">
            Knits, jackets and trousers made to go over one another
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/men" className="btn-main">
              Shop men
            </Link>
            <Link to="/women" className="btn-main">
              Shop women
            </Link>
          </div>
        </div>
        <div className="horizon" aria-hidden="true" />
      </section>

      {error && !products ? (
        <div className="page">
          <LoadError error={error} onRetry={reload} />
        </div>
      ) : products ? (
        products.length > 0 && <OutfitBuilder products={products} />
      ) : (
        <div className="min-h-[60rem]" aria-busy="true" />
      )}

      <section className="grid md:grid-cols-2">
        {[
          ["men", "Men", "Three men in padded jackets and knitted hats", "object-[50%_20%]"],
          ["women", "Women", "A woman in a camel hooded sweatshirt in a canyon", "object-[50%_100%]"],
        ].map(([id, name, alt, position]) => (
          <Link key={id} to={`/${id}`} className="group relative block overflow-hidden bg-ink">
            <img
              {...photo(id)}
              sizes="(min-width: 768px) 50vw, 100vw"
              alt={alt}
              loading="lazy"
              className={`aspect-[4/3] w-full object-cover md:aspect-square lg:aspect-[5/4] ${position}`}
            />
            <span className="absolute bottom-5 left-5 flex min-h-12 items-center rounded-full bg-white px-6 text-lg font-semibold transition-colors group-hover:bg-ink group-hover:text-white sm:bottom-8 sm:left-8">
              Shop {name.toLowerCase()}
            </span>
          </Link>
        ))}
      </section>

      <section className="page py-20 sm:py-28" aria-labelledby="featured">
        <h2 id="featured" className="mb-8 text-title">
          Tops and jackets
        </h2>
        {!error && <ProductGrid products={products && pickFeatured(products)} />}
      </section>

      <section className="bg-haze">
        <dl className="page grid gap-8 py-14 md:grid-cols-3 md:gap-12">
          {[
            ["Pay when it arrives", "Give the courier cash at your door. There is no card to enter here."],
            ["Free delivery", "The total in your bag is all you pay."],
            ["Order without an account", "Your order number and phone are enough to track it."],
          ].map(([name, detail]) => (
            <div key={name}>
              <dt className="wide text-xl">{name}</dt>
              <dd className="soft mt-2 max-w-xs">{detail}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
