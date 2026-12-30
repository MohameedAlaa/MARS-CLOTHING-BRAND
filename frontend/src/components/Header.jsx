import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useBag } from "../context/BagContext";
import Wordmark from "./Wordmark";

const LINKS = [
  ["/men", "Men"],
  ["/women", "Women"],
  ["/outfit", "Build an outfit"],
];
const MORE = [
  ["/track", "Track an order"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

const linkClass = ({ isActive }) =>
  `relative py-2 after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-500 after:ease-glide hover:after:scale-x-100 ${isActive ? "" : "after:scale-x-0"}`;
const icon = "grid size-11 place-items-center transition-opacity hover:opacity-60";

export default function Header() {
  const { user } = useAuth();
  const { count } = useBag();
  const [open, setOpen] = useState(null); // "menu", "search" or null
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const searchBox = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  // On the home page the bar is clear until the photo has gone by.
  const clear = pathname === "/" && !scrolled && !open;

  useEffect(() => {
    const check = () => setScrolled(window.scrollY > window.innerHeight * 0.75);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [pathname]);

  useEffect(() => setOpen(null), [pathname, search]);
  useEffect(() => {
    if (open === "search") searchBox.current?.focus();
    const close = (event) => event.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  const toggle = (panel) => setOpen(open === panel ? null : panel);
  const submit = (event) => {
    event.preventDefault();
    const words = new FormData(event.currentTarget).get("q").trim();
    if (words) navigate(`/search?q=${encodeURIComponent(words)}`);
    setOpen(null);
  };

  return (
    <header
      style={{ viewTransitionName: "header" }}
      className={`sticky top-0 z-30 transition-colors duration-500 ${clear ? "text-white" : "bg-white text-ink"}`}
    >
      <div className="mx-auto grid h-16 max-w-page grid-cols-[1fr_auto_1fr] items-center px-2 sm:px-10">
        <div>
          <button
            type="button"
            onClick={() => toggle("menu")}
            aria-expanded={open === "menu"}
            aria-controls="menu"
            aria-label="Menu"
            className={`${icon} lg:hidden`}
          >
            {open === "menu" ? (
              <X strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
          <nav aria-label="Shop" className="hidden gap-8 lg:flex">
            {LINKS.map(([to, label]) => (
              <NavLink key={to} to={to} viewTransition className={linkClass}>
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
        <Link to="/" viewTransition className="py-3">
          <Wordmark title="MARS, home" className="h-[1.15rem] sm:h-[1.4rem]" />
        </Link>
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => toggle("search")}
            aria-expanded={open === "search"}
            aria-controls="search"
            aria-label="Search"
            className={icon}
          >
            <Search strokeWidth={1.5} aria-hidden="true" />
          </button>
          <Link
            to={user ? "/account" : "/sign-in"}
            aria-label={user ? "Your account" : "Sign in"}
            className={`${icon} max-sm:hidden`}
          >
            <UserRound strokeWidth={1.5} aria-hidden="true" />
          </Link>
          <Link
            to="/bag"
            aria-label={`Bag, ${count} ${count === 1 ? "item" : "items"}`}
            className={`relative ${icon}`}
          >
            <ShoppingBag strokeWidth={1.5} aria-hidden="true" />
            {count > 0 && (
              <span className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-planet px-1 text-xs font-semibold text-white">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>

      {open === "search" && (
        <form id="search" role="search" onSubmit={submit} className="page flex animate-drop gap-3 pb-8 pt-4">
          <input
            ref={searchBox}
            name="q"
            type="search"
            aria-label="Search the clothes"
            placeholder="Jacket, navy, jeans"
            className="input"
          />
          <button type="submit" className="btn">
            Search
          </button>
        </form>
      )}
      {open === "menu" && (
        <nav
          id="menu"
          aria-label="Menu"
          className="page flex h-[calc(100svh-4rem)] animate-drop flex-col items-start gap-2 pb-8 pt-8 lg:hidden"
        >
          {LINKS.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              viewTransition
              className={(state) => `${linkClass(state)} text-4xl font-light [font-stretch:125%]`}
            >
              {label}
            </NavLink>
          ))}
          <div className="mt-auto grid w-full grid-cols-2 justify-items-start gap-1">
            {[[user ? "/account" : "/sign-in", user ? "Your account" : "Sign in"], ...MORE].map(
              ([to, label]) => (
                <NavLink key={to} to={to} viewTransition className={linkClass}>
                  {label}
                </NavLink>
              ),
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
