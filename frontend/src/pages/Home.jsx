import { Link } from "react-router-dom";
import Catalogue from "../components/Catalogue";
import OutfitBuilder from "../components/OutfitBuilder";
import { Banner } from "../components/Photo";
import ProductCard from "../components/ProductCard";
import useTitle from "../hooks/useTitle";

const FEATURED = ["m4", "w2", "m5", "w6"]; // photo ids

export default function Home() {
  useTitle();
  return (
    <>
      <section className="relative bg-sky sm:h-[min(44rem,calc(100vh-4rem))]">
        <Banner
          name="hero"
          alt="Three people in long grey coats and black roll-necks sitting on a desert hill"
          eager
          className="aspect-[5/4] w-full object-[70%_40%] sm:absolute sm:inset-0 sm:aspect-auto sm:h-full sm:object-[50%_35%]"
        />
        <div className="page relative flex h-full flex-col justify-center py-10 sm:pb-24 sm:pt-16">
          <h1 className="text-[2.6rem] sm:text-4xl lg:text-5xl xl:text-6xl min-[1400px]:text-7xl">
            <span className="block">Hot by day.</span> <span className="block">Cold by night.</span>{" "}
            <span className="block">
              Dress in <br className="max-sm:hidden" />
              layers.
            </span>
          </h1>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/men" className="btn">
              Shop men
            </Link>
            <Link to="/women" className="btn">
              Shop women
            </Link>
          </div>
        </div>
      </section>

      <Catalogue>
        {(products) => (
          <>
            <section className="bg-sky-light py-16 sm:py-24">
              <div className="page">
                <OutfitBuilder products={products} />
              </div>
            </section>
            <section className="page py-16 sm:py-24">
              <h2>Four to start with</h2>
              <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 lg:grid-cols-4 lg:gap-x-4">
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

      <section aria-label="Collections" className="grid md:grid-cols-2">
        {[
          ["/men", "Men", "men", "Three men in padded coats and knitted hats under a clear sky"],
          ["/women", "Women", "women", "A woman in a rust-coloured hoodie in front of a rock face"],
        ].map(([to, label, photo, alt]) => (
          <Link key={to} to={to} className="group relative block focus-visible:z-10">
            <Banner name={photo} alt={alt} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[4/3] w-full" />
            <span className="btn absolute bottom-5 left-4 group-hover:shadow-[0_0_0_4px_theme(colors.rim)] sm:left-8">
              Shop {label.toLowerCase()}
            </span>
          </Link>
        ))}
      </section>
    </>
  );
}
