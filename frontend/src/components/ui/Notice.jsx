import { CircleAlert } from "lucide-react";

/** Inline error, optionally with a retry button. Renders nothing without text. */
export default function Notice({ children, onRetry, className = "" }) {
  if (!children) return null;
  return (
    <div
      role="alert"
      className={`flex flex-wrap items-center gap-3 rounded border border-planet px-4 py-3 text-planet ${className}`}
    >
      <CircleAlert size={20} aria-hidden="true" className="shrink-0" />
      <p className="min-w-0 flex-1">{children}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className="font-semibold underline underline-offset-4">
          Try again
        </button>
      )}
    </div>
  );
}
