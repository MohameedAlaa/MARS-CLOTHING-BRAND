import { Link } from "react-router-dom";
import useTitle from "../hooks/useTitle";

export default function About() {
  useTitle("About");
  return (
    <>
      <img
        src="/img/dunes-2200.webp"
        srcSet="/img/dunes-1000.webp 1000w, /img/dunes-2200.webp 2200w"
        sizes="100vw"
        alt="Three people in grey coats standing in front of desert hills"
        className="h-[50vh] w-full object-cover object-[50%_70%] sm:h-[65vh]"
      />
      <div className="page grid gap-x-16 gap-y-8 py-14 sm:py-20 lg:grid-cols-2">
        <h1 className="max-w-[14ch] text-display">A clothing brand from Cairo</h1>
        <div className="max-w-prose space-y-5 text-lg leading-relaxed">
          <p>
            MARS makes modern clothes for men and women: fine knits, sweatshirts, jackets and wide trousers. What
            you wear says who you are, so the pieces are plain enough to make your own.
          </p>
          <p>
            We sort the store by layer instead of by trend. Start with something thin, put a knit over it, and
            finish with a jacket. When the evening gets colder, you add one. When it warms up, you take one off.
          </p>
          <div className="flex flex-wrap gap-3 pt-3">
            <Link to="/men" className="btn-main">
              Shop men
            </Link>
            <Link to="/women" className="btn-main">
              Shop women
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
