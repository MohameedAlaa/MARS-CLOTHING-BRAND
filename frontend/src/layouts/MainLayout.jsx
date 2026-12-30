import { Menu, Search, ShoppingBag, User } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import BagDrawer from "../components/BagDrawer";
import ErrorBoundary from "../components/ErrorBoundary";
import ServerWaking from "../components/ServerWaking";
import Drawer from "../components/ui/Drawer";
import { useCart } from "../context/CartContext";

const SHOP = [
  ["/men", "Men"],
  ["/women", "Women"],
];
const HELP = [
  ["/track", "Track an order"],
  ["/contact", "Contact"],
  ["/about", "About MARS"],
];

function SearchForm({ onDone, className = "" }) {
  const navigate = useNavigate();
  const search = (event) => {
    event.preventDefault();
    const q = new FormData(event.currentTarget).get("q").trim();
    if (!q) return;
    navigate(`/search?q=${encodeURIComponent(q)}`);
    onDone?.();
  };
  return (
    <form role="search" onSubmit={search} className={`relative ${className}`}>
      <Search
        size={18}
        strokeWidth={1.75}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2"
      />
      <input
        name="q"
        type="search"
        maxLength={60}
        aria-label="Search the store"
        placeholder="Search"
        className="input !min-h-11 !rounded-full !border-transparent !bg-haze !py-2 !pl-11"
      />
    </form>
  );
}

function Header() {
  const { count, setOpen } = useCart();
  const [menu, setMenu] = useState(false);
  const close = () => setMenu(false);

  return (
    <header className="sticky top-0 z-20 border-b border-ink-faint bg-white">
      <div className="page flex h-[4.5rem] items-center gap-2">
        <Link to="/" aria-label="MARS home" className="mr-6 shrink-0">
          <img src="/img/logo.png" alt="" width="73" height="56" className="h-14 w-auto" />
        </Link>
        <nav aria-label="Shop" className="hidden gap-1 md:flex">
          {SHOP.map(([to, name]) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex h-11 items-center rounded-full px-4 text-lg font-semibold transition-colors ${
                  isActive ? "bg-ink text-white" : "hover:bg-haze"
                }`
              }
            >
              {name}
            </NavLink>
          ))}
        </nav>
        <SearchForm className="ml-auto hidden w-60 md:block" />
        <Link to="/account" className="icon-btn ml-auto md:ml-2" aria-label="Your account">
          <User size={22} strokeWidth={1.75} />
        </Link>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="icon-btn relative"
          aria-label={count ? `Your bag, ${count} in it` : "Your bag, empty"}
        >
          <ShoppingBag size={22} strokeWidth={1.75} />
          {count > 0 && (
            <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-planet px-1 text-xs font-semibold tabular-nums text-white">
              {count}
            </span>
          )}
        </button>
        <button type="button" onClick={() => setMenu(true)} className="icon-btn md:hidden" aria-label="Menu">
          <Menu size={24} strokeWidth={1.75} />
        </button>
      </div>

      <Drawer open={menu} onClose={close} title="Menu">
        <div className="px-6 pb-8">
          <SearchForm onDone={close} />
          <nav aria-label="Menu" className="mt-6 flex flex-col">
            {SHOP.map(([to, name]) => (
              <Link key={to} to={to} onClick={close} className="wide py-2 text-3xl">
                {name}
              </Link>
            ))}
            <span className="h-5" />
            {HELP.map(([to, name]) => (
              <Link key={to} to={to} onClick={close} className="py-2.5 text-lg">
                {name}
              </Link>
            ))}
          </nav>
        </div>
      </Drawer>
    </header>
  );
}

function Footer() {
  return (
    <footer className="mt-auto bg-ink text-white">
      <div className="page flex flex-wrap justify-between gap-x-16 gap-y-10 py-14">
        <div>
          <img src="/img/logo.png" alt="MARS" width="130" height="100" className="h-24 w-auto" loading="lazy" />
          <p className="mt-4 max-w-xs text-white/75">Clothing in layers, from Cairo</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-16 gap-y-1 self-start">
          {[SHOP[0], HELP[0], SHOP[1], HELP[1], ["/account", "Your account"], HELP[2]].map(([to, name]) => (
            <Link key={to} to={to} className="py-1.5 underline-offset-4 hover:underline">
              {name}
            </Link>
          ))}
        </nav>
      </div>
      <p className="page pb-8 text-sm text-white/70">© {new Date().getFullYear()} MARS</p>
    </footer>
  );
}

export default function MainLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only z-30 rounded-full bg-ink px-5 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <ServerWaking />
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <ErrorBoundary key={pathname}>
          <Outlet />
        </ErrorBoundary>
      </main>
      <Footer />
      <BagDrawer />
    </div>
  );
}
