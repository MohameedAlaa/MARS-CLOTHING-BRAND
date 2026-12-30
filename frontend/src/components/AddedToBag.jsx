import { useEffect } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { useBag } from "../context/BagContext";

/** Confirms what just went into the bag. */
export default function AddedToBag() {
  const { added, dismiss } = useBag();

  useEffect(() => {
    if (!added) return undefined;
    const timer = setTimeout(dismiss, 7000);
    return () => clearTimeout(timer);
  }, [added, dismiss]);

  return (
    <div role="status" className="fixed inset-x-4 top-20 z-50 sm:left-auto sm:right-10 sm:w-[26rem]">
      {added && (
        <div
          key={added.at}
          className="flex animate-drop items-center gap-4 bg-ink py-3 pl-5 pr-2 text-white"
        >
          <p className="flex-1">
            {added.names.length === 1 ? added.names[0] : `${added.names.length} pieces`} added to your bag
          </p>
          <Link to="/bag" onClick={dismiss} className="shrink-0 font-medium underline underline-offset-4">
            View bag
          </Link>
          <button type="button" onClick={dismiss} aria-label="Dismiss" className="grid size-11 place-items-center">
            <X size={20} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
