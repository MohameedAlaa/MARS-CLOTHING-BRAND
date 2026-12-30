import { Link } from "react-router-dom";
import Catalogue from "../components/Catalogue";
import Hero from "../components/Hero";
import OutfitBuilder from "../components/OutfitBuilder";
import { Banner } from "../components/Photo";
import ProductCard from "../components/ProductCard";
import useTitle from "../hooks/useTitle";

const FEATURED = ["m4", "w2", "m5", "w6"]; // photo ids

export default function Home() {
  useTitle();
  return (
    <>
      <Hero />

      <Catalogue>
        {(products) => (
          <>
            <section className="bg-mist-light py-20 sm:py-32">
              <div className="page">
                <OutfitBuilder products={products} />
              </div>
            </section>
            <section className="page py-20 sm:py-32">
              <h2>Four to start with</h2>
              <div className="mt-12 grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-4 lg:gap-x-4">
                {FEATURED.map((id) => products.find((p) => p.images[0].includes(`/${id}-`)))
                  .filter(Boolean)
                  .map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
              </div>
            </section>
          </>
        )}
      </Catalogue>

      {/* Two doors: the one you point at opens wider. */}
      <section aria-label="Collections" className="flex flex-col gap-1 md:h-[min(88vh,56rem)] md:flex-row">
        {[
          ["/men", "Men", "men", "Three men in padded coats and knitted hats under a clear sky"],
          ["/women", "Women", "women", "A woman in a rust-coloured hoodie in front of a rock face"],
        ].map(([to, label, photo, alt]) => (
          <Link
            key={to}
            to={to}
            viewTransition
            className="group relative h-[70vh] overflow-hidden text-white transition-[flex-grow] duration-1000 ease-glide focus-visible:-outline-offset-8 md:h-auto md:flex-1 md:hover:grow-[1.7]"
          >
            <Banner
              name={photo}
              alt={alt}
              sizes="(min-width: 768px) 65vw, 130vw"
              className="drift absolute inset-0 h-full w-full"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-ink/75 to-transparent to-60%" />
            <span className="absolute bottom-8 left-4 text-5xl font-light tracking-[-0.03em] [font-stretch:125%] sm:bottom-12 sm:left-10 sm:text-7xl">
              {label}
              <span className="mt-3 block h-px origin-left scale-x-[.25] bg-current transition-transform duration-1000 ease-glide group-hover:scale-x-100" />
            </span>
          </Link>
        ))}
      </section>
    </>
  );
}
