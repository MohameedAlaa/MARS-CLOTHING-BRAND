import { X } from "lucide-react";
import { useEffect, useRef } from "react";

/** A panel from the right edge. The browser's own dialog keeps focus inside and closes on Escape. */
export default function Drawer({ open, onClose, title, children }) {
  const ref = useRef(null);

  useEffect(() => {
    if (open && !ref.current.open) ref.current.showModal();
    if (!open && ref.current.open) ref.current.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(event) => event.target === ref.current && onClose()}
      aria-label={title}
      className="m-0 ml-auto h-dvh max-h-none w-full max-w-md bg-white p-0 text-ink open:animate-slide-in"
    >
      {open && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between py-3 pl-6 pr-3">
            <h2 className="text-xl">{title}</h2>
            <button type="button" onClick={onClose} className="icon-btn" aria-label="Close">
              <X size={22} strokeWidth={1.75} />
            </button>
          </div>
          {children}
        </div>
      )}
    </dialog>
  );
}
