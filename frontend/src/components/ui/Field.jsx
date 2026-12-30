import { useId } from "react";

/** A labelled input, select or textarea with its error underneath. */
export default function Field({ label, error, hint, as: Control = "input", className = "", ...props }) {
  const id = useId();
  const note = error ?? hint;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block font-medium">
        {label}
      </label>
      <Control
        id={id}
        className="input"
        aria-invalid={Boolean(error)}
        aria-describedby={note ? `${id}-note` : undefined}
        {...props}
      />
      {note && (
        <p id={`${id}-note`} className={`mt-1.5 text-sm ${error ? "text-planet-deep" : "soft"}`}>
          {note}
        </p>
      )}
    </div>
  );
}
