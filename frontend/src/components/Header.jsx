import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useBag } from "../context/BagContext";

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
  `py-2 font-semibold decoration-rim decoration-[3px] underline-offset-8 hover:underline ${isActive ? "underline" : ""}`;
const icon = "grid size-11 place-items-center rounded hover:bg-sky";

export default function Header() {
  const { user } = useAuth();
  const { count } = useBag();
  const [open, setOpen] = useState(null); // "menu", "search" or null
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const searchBox = useRef(null);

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
    <header className="sticky top-0 z-30 bg-sky-light">
      <div className="mx-auto grid h-16 max-w-page grid-cols-[1fr_auto_1fr] items-center px-2 sm:px-8">
        <div>
          <button
            type="button"
            onClick={() => toggle("menu")}
            aria-expanded={open === "menu"}
            aria-controls="menu"
            aria-label="Menu"
            className={`${icon} lg:hidden`}
          >
            {open === "menu" ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
          <nav aria-label="Shop" className="hidden gap-8 lg:flex">
            {LINKS.map(([to, label]) => (
              <NavLink key={to} to={to} className={linkClass}>
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
        {/* The badge hangs over the edge of the bar, like a patch sewn on. */}
        <Link to="/" className="relative z-10 h-16 rounded">
          <img src="/img/logo.png" alt="MARS, home" width="393" height="302" className="h-[84px] w-auto pt-1.5 sm:h-24" />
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
            <Search aria-hidden="true" />
          </button>
          <Link
            to={user ? "/account" : "/sign-in"}
            aria-label={user ? "Your account" : "Sign in"}
            className={`${icon} max-sm:hidden`}
          >
            <UserRound aria-hidden="true" />
          </Link>
          <Link to="/bag" aria-label={`Bag, ${count} ${count === 1 ? "item" : "items"}`} className={`relative ${icon}`}>
            <ShoppingBag aria-hidden="true" />
            {count > 0 && (
              <span className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-rim px-1 text-xs font-bold">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>

      {open === "search" && (
        <form id="search" role="search" onSubmit={submit} className="page flex gap-3 pb-5 pt-10">
          <input ref={searchBox} name="q" type="search" aria-label="Search the clothes" placeholder="Jacket, navy, jeans" className="input" />
          <button type="submit" className="btn">
            Search
          </button>
        </form>
      )}
      {open === "menu" && (
        <nav id="menu" aria-label="Menu" className="page flex flex-col gap-1 pb-6 pt-10 lg:hidden">
          {LINKS.map(([to, label]) => (
            <NavLink key={to} to={to} className={(state) => `${linkClass(state)} text-2xl`}>
              {label}
            </NavLink>
          ))}
          <div className="mt-4 grid grid-cols-2 gap-1">
            {[[user ? "/account" : "/sign-in", user ? "Your account" : "Sign in"], ...MORE].map(([to, label]) => (
              <NavLink key={to} to={to} className={linkClass}>
                {label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
