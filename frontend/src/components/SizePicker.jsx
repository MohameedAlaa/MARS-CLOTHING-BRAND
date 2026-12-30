/** Radio buttons for sizes. `options` is a list of { size, available }. */
export default function SizePicker({ options, value, onChange, legend = "Size" }) {
  return (
    <fieldset>
      <legend className="mb-2 font-medium">{legend}</legend>
      <div className="flex flex-wrap gap-3">
        {options.map(({ size, available }) => (
          <label
            key={size}
            className={`choice has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-planet ${value === size ? "choice-on" : ""} ${available ? "" : "!cursor-not-allowed text-ink-soft line-through"}`}
          >
            <input
              type="radio"
              name={legend}
              value={size}
              checked={value === size}
              disabled={!available}
              onChange={() => onChange(size)}
              className="sr-only"
            />
            {size}
            {!available && <span className="sr-only"> (sold out)</span>}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
