import { Link } from "react-router-dom";
import { CONTACT } from "../lib/store";
import Planet from "./Planet";
import Wordmark from "./Wordmark";

/** Only the top of a very large planet shows, with the sun low on the left. */
const horizon = (seconds, shape) => ({
  x: 0.5,
  y: 0.5 + shape * 0.92,
  radius: shape * 0.92,
  sun: [-0.75, 0.6, 0.28],
});

const LINKS = [
  ["/men", "Men"],
  ["/women", "Women"],
  ["/outfit", "Build an outfit"],
  ["/track", "Track an order"],
  ["/about", "About MARS"],
  ["/contact", "Contact"],
];

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-ink pt-16 text-white sm:pt-24">
      <div className="page grid gap-10 md:grid-cols-[1fr_auto] md:items-start">
        <nav aria-label="Footer" className="grid max-w-md grid-cols-2 gap-x-8">
          {LINKS.map(([to, label]) => (
            <Link
              key={to}
              to={to}
              viewTransition
              className="justify-self-start py-2 underline-offset-[5px] hover:underline"
            >
              {label}
            </Link>
          ))}
        </nav>
        <address className="not-italic">
          <a href={`mailto:${CONTACT.email}`} className="block py-2 underline-offset-[5px] hover:underline">
            {CONTACT.email}
          </a>
          <a href={CONTACT.phoneLink} className="block py-2 underline-offset-[5px] hover:underline">
            {CONTACT.phone}
          </a>
          <p className="py-2">Cairo, Egypt</p>
        </address>
      </div>
      {/* The word sets behind the planet. */}
      <div className="relative mt-16 h-[34vw] sm:mt-24">
        <Wordmark planet={false} className="absolute left-1/2 top-0 w-[92%] -translate-x-1/2" />
        <Planet frame={horizon} className="absolute inset-0 h-full w-full" />
      </div>
    </footer>
  );
}
