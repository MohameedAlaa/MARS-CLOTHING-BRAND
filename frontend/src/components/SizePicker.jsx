/** Sizes as radio buttons, so arrow keys and screen readers work without extra code. */
export default function SizePicker({ sizes, value, onChange, name, light = false }) {
  const on = light ? "border-white bg-white text-ink" : "border-ink bg-ink text-white";
  const off = light ? "border-white/50 hover:border-white" : "border-ink/30 hover:border-ink";
  return (
    <div role="radiogroup" aria-label="Size" className="flex flex-wrap gap-2">
      {sizes.map(({ size, stock }) => (
        <label
          key={size}
          className={`flex h-12 min-w-14 items-center justify-center rounded-full border px-4 font-medium transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-planet ${
            stock === 0
              ? "cursor-not-allowed border-dashed border-ink/30 text-ink-soft line-through"
              : `cursor-pointer ${value === size ? on : off}`
          }`}
        >
          <input
            type="radio"
            name={name}
            value={size}
            checked={value === size}
            disabled={stock === 0}
            onChange={() => onChange(size)}
            className="sr-only"
          />
          {size}
          {stock === 0 && <span className="sr-only">, sold out</span>}
        </label>
      ))}
    </div>
  );
}
