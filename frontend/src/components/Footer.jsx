import { Link } from "react-router-dom";
import { CONTACT } from "../lib/store";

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
    <footer className="bg-indigo-dark py-14 text-white">
      <div className="page grid gap-10 md:grid-cols-[auto_1fr_auto] md:items-start md:gap-16">
        <img src="/img/logo.png" alt="MARS" width="393" height="302" loading="lazy" className="h-28 w-auto" />
        <nav aria-label="Footer" className="grid max-w-md grid-cols-2 gap-x-8">
          {LINKS.map(([to, label]) => (
            <Link key={to} to={to} className="py-2 underline-offset-4 hover:underline">
              {label}
            </Link>
          ))}
        </nav>
        <address className="not-italic">
          <a href={`mailto:${CONTACT.email}`} className="block py-2 hover:underline">
            {CONTACT.email}
          </a>
          <a href={CONTACT.phoneLink} className="block py-2 hover:underline">
            {CONTACT.phone}
          </a>
          <p className="py-2">Cairo, Egypt</p>
        </address>
      </div>
    </footer>
  );
}
