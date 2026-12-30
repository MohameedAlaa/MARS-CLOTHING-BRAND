import { useId, useState } from "react";

/**
 * A labelled input. Pass `children` (options) to get a select, or `rows` to get
 * a text area. Password inputs get a button to show what was typed.
 */
export default function Field({ label, hint, children, className = "", type, rows, ...props }) {
  const id = useId();
  const [revealed, setRevealed] = useState(false);
  const Input = children ? "select" : rows ? "textarea" : "input";
  const isPassword = type === "password";

  return (
    <div className={className}>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="font-medium">
          {label}
        </label>
        {isPassword && (
          <button type="button" onClick={() => setRevealed(!revealed)} className="link text-sm">
            {revealed ? "Hide password" : "Show password"}
          </button>
        )}
      </div>
      <Input
        id={id}
        type={isPassword && revealed ? "text" : type}
        rows={rows}
        aria-describedby={hint ? `${id}-hint` : undefined}
        className="input"
        {...props}
      >
        {children}
      </Input>
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-indigo-soft">
          {hint}
        </p>
      )}
    </div>
  );
}
