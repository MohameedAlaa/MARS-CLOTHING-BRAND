import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Shuffle } from "lucide-react";
import { useBag } from "../context/BagContext";
import { DEPARTMENTS, LAYERS, MAX_PER_SIZE, money } from "../lib/store";
import { ProductPhoto } from "./Photo";
import SizePicker from "./SizePicker";

const PARTS = LAYERS.filter((layer) => layer.id !== "dress");
const SIZES = ["S", "M", "L", "XL"];

function Part({ part, options, index, worn, onMove, onToggle }) {
  const product = options[index];
  const before = useRef(null);
  useEffect(() => {
    const timer = setTimeout(() => (before.current = product.images[0]), 0);
    return () => clearTimeout(timer);
  }, [product]);
  const arrow =
    "grid size-11 place-items-center bg-white transition-colors duration-300 hover:bg-ink hover:text-white";
  return (
    <div className="min-w-0">
      <div className="mb-2 flex min-h-11 items-center justify-between gap-2">
        <h3>{part.part}</h3>
        <label className="flex min-h-11 cursor-pointer items-center gap-2">
          <input type="checkbox" checked={worn} onChange={onToggle} className="size-5 accent-ink" />
          Wear<span className="sr-only"> the {part.part.toLowerCase()} layer</span>
        </label>
      </div>
      <div className="relative overflow-hidden bg-white">
        {/* The last piece stays underneath while the next one is uncovered. */}
        {before.current && <ProductPhoto src={before.current} className="absolute inset-0" />}
        <div
          key={product.id}
          className={`relative animate-swap transition-opacity duration-500 ${worn ? "" : "bg-white opacity-25 grayscale"}`}
        >
          <ProductPhoto src={product.images[0]} alt={`${product.name} in ${product.color.toLowerCase()}`} />
        </div>
        {options.length > 1 && (
          <div className="absolute bottom-0 right-0 flex">
            <button
              type="button"
              onClick={() => onMove(-1)}
              aria-label={`Previous ${part.part.toLowerCase()} layer`}
              className={arrow}
            >
              <ChevronLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onMove(1)}
              aria-label={`Next ${part.part.toLowerCase()} layer`}
              className={arrow}
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
      <p className="mt-3 leading-snug" aria-live="polite">
        <Link to={`/product/${product.slug}`} className="font-medium underline-offset-[5px] hover:underline">
          {product.name}
        </Link>
        <br />
        {product.color}, {money(product.price)}
      </p>
    </div>
  );
}

/** Pick one piece per layer and put the whole outfit in the bag. */
export default function OutfitBuilder({ products }) {
  const { add, quantityOf } = useBag();
  const [department, setDepartment] = useState("men");
  const [picked, setPicked] = useState({}); // "men-base": position in that rack
  const [skipped, setSkipped] = useState({}); // "men-base": true when left out
  const [size, setSize] = useState("");
  const [asked, setAsked] = useState(false);

  const dealing = useRef(0);
  useEffect(() => () => clearTimeout(dealing.current), []);

  const racks = PARTS.map((part) => {
    const key = `${department}-${part.id}`;
    const options = products.filter((p) => p.department === department && p.layer === part.id);
    return { part, key, options, index: picked[key] ?? 0, worn: !skipped[key] };
  }).filter((rack) => rack.options.length);

  const outfit = racks.filter((r) => r.worn).map((r) => r.options[r.index]);
  const total = outfit.reduce((sum, product) => sum + product.price, 0);
  const inSize = (product, wanted) => product.variants.find((v) => v.size === wanted);
  const canAdd = (variant) => variant && quantityOf(variant.id) < Math.min(variant.stock, MAX_PER_SIZE);
  const missing = size ? outfit.filter((product) => !canAdd(inSize(product, size))) : [];

  const move = ({ key, options, index }, step) =>
    setPicked({ ...picked, [key]: (index + step + options.length) % options.length });

  /** Deals new pieces, slowing down until each rack stops on one. */
  const shuffle = () => {
    clearTimeout(dealing.current);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const deal = (left) => {
      setPicked((now) => ({
        ...now,
        ...Object.fromEntries(
          racks
            .filter((rack) => rack.options.length > 1)
            .map(({ key, options }) => {
              // Never the same piece twice in a row, so every turn shows.
              const step = 1 + Math.floor(Math.random() * (options.length - 1));
              return [key, ((now[key] ?? 0) + step) % options.length];
            }),
        ),
      }));
      if (left > 0) dealing.current = setTimeout(deal, 130 + (5 - left) * 70, left - 1);
    };
    deal(still ? 0 : 5);
  };

  const addOutfit = () => {
    setAsked(true);
    if (!size || missing.length) return;
    add(
      outfit.map((product) => inSize(product, size)),
      outfit.map((product) => product.name),
    );
    setAsked(false);
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2>Build an outfit, layer by layer</h2>
          <p className="mt-3 max-w-prose">Go through each rack and untick any layer you don&apos;t need.</p>
        </div>
        <div role="group" aria-label="Whose clothes" className="flex flex-wrap gap-3">
          <button type="button" onClick={shuffle} className="choice">
            <Shuffle size={18} strokeWidth={1.5} aria-hidden="true" />
            Surprise me
          </button>
          {Object.entries(DEPARTMENTS).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={department === id}
              onClick={() => {
                clearTimeout(dealing.current);
                setDepartment(id);
              }}
              className={`choice ${department === id ? "choice-on" : ""}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-4 lg:gap-x-4">
        {racks.map((rack) => (
          <Part
            key={rack.key}
            part={rack.part}
            options={rack.options}
            index={rack.index}
            worn={rack.worn}
            onMove={(step) => move(rack, step)}
            onToggle={() => setSkipped({ ...skipped, [rack.key]: rack.worn })}
          />
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
        <SizePicker
          legend="Size for the whole outfit"
          options={SIZES.map((s) => ({ size: s, available: true }))}
          value={size}
          onChange={setSize}
        />
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <p className="text-xl" aria-live="polite">
            {outfit.length === 1 ? "1 piece" : `${outfit.length} pieces`}, {money(total)}
          </p>
          <button type="button" onClick={addOutfit} disabled={!outfit.length} className="btn">
            Add outfit to bag
          </button>
        </div>
      </div>
      <p role="status" className="mt-3 min-h-6 font-medium text-planet sm:text-right">
        {asked && !size && "Choose a size first."}
        {asked &&
          size &&
          missing.length > 0 &&
          `No more in ${size}: ${missing.map((p) => p.name.toLowerCase()).join(", ")}. Swap or untick it to continue.`}
      </p>
    </div>
  );
}
