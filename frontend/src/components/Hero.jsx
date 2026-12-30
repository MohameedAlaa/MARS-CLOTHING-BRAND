import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Banner } from "./Photo";
import Planet from "./Planet";

let seen = false; // the opening plays once per visit, not on every return to the home page

/** The sun comes round the edge of the planet. The disc must sit where .aperture does (index.css). */
function sunrise(seconds, shape) {
  const t = Math.min(seconds / 2.2, 1);
  const angle = -2.75 + (1 - (1 - t) ** 3) * 1.95;
  const wide = shape > 0.8;
  return {
    x: wide ? 0.66 : 0.5,
    y: wide ? 0.5 : 0.41,
    radius: wide ? 0.34 : 0.4,
    sun: [Math.sin(angle), 0.32, Math.cos(angle)],
  };
}

export default function Hero() {
  const [skip] = useState(() => seen || matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [lit, setLit] = useState(false);
  const [open, setOpen] = useState(skip);

  useEffect(() => {
    if (open) return undefined;
    // On a slow connection the photo does not wait for the planet.
    const timer = setTimeout(setOpen, lit ? 1700 : 2500, true);
    return () => clearTimeout(timer);
  }, [lit, open]);
  useEffect(() => {
    if (open) seen = true;
  }, [open]);

  const delay = (seconds) => ({ animationDelay: `${skip ? seconds / 3 : seconds}s` });

  return (
    <section className="relative -mt-16 h-svh max-h-[70rem] min-h-[36rem] overflow-hidden bg-ink text-white">
      {!skip && (
        <Planet frame={sunrise} onReady={() => setLit(true)} className="absolute inset-0 h-full w-full" />
      )}
      <div
        className={`absolute inset-0 overflow-hidden bg-ink ${skip ? "" : `aperture ${open ? "aperture-open" : ""}`}`}
      >
        <Banner
          name="hero"
          alt="Three people in long grey coats and black roll-necks sitting on a desert hill"
          eager
          sizes="(min-width: 640px) 100vw, 180vw"
          className="h-full w-full object-[70%_50%] brightness-[.8] contrast-[1.08] sm:object-[50%_45%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-ink/45 sm:bg-gradient-to-r sm:from-ink/75 sm:via-ink/20 sm:to-transparent" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/60 to-transparent" />
      </div>

      <div className="page relative flex h-full flex-col justify-end pb-10 sm:pb-16">
        <h1 className="text-[2.6rem] sm:text-5xl lg:text-[4rem] min-[1400px]:text-[5rem]">
          {["Hot by day.", "Cold by night.", "Dress in layers."].map((line, i) => (
            <span key={line} className="line">
              <span style={delay(0.35 + i * 0.16)}>{line} </span>
            </span>
          ))}
        </h1>
        <div className="mt-8 flex flex-wrap gap-3 sm:mt-10">
          <Link to="/men" viewTransition className="btn btn-light">
            Shop men
          </Link>
          <Link to="/women" viewTransition className="btn btn-light">
            Shop women
          </Link>
        </div>
      </div>
    </section>
  );
}
