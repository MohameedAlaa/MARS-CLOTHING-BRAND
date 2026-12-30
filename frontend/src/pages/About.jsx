import { Link } from "react-router-dom";
import { Banner } from "../components/Photo";
import useTitle from "../hooks/useTitle";

export default function About() {
  useTitle("About");
  return (
    <>
      <div className="h-[min(48rem,80vh)] overflow-hidden">
        <Banner
          name="rocks"
          alt="Two models in caps and clear raincoats on red rock under a deep blue sky"
          eager
          className="drift h-full w-full object-[50%_15%]"
        />
      </div>
      <div className="page grid gap-10 py-20 sm:py-32 lg:grid-cols-2 lg:gap-16">
        <h1>A clothing brand from Cairo, named after the red planet</h1>
        <div className="max-w-prose space-y-5 text-lg leading-relaxed">
          <p>
            Mars and the desert around Cairo have something in common: they are hot in the sun and cold the
            moment it sets. One outfit has to cover both.
          </p>
          <p>
            So we sort our clothes by layer. A thin one against the skin, a warm one over it, and a jacket for
            when you step outside. Each layer is made to go with the others, for men and for women.
          </p>
          <p>
            <Link to="/outfit" className="btn mt-3">
              Build an outfit
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
