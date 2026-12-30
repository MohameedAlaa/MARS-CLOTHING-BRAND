import { useEffect, useState } from "react";
import { SERVER_WAKING } from "../services/api";
import Spinner from "./ui/Spinner";

/** Explains the long first wait when the free server has gone to sleep. */
export default function ServerWaking() {
  const [waking, setWaking] = useState(false);

  useEffect(() => {
    const update = (event) => setWaking(event.detail);
    window.addEventListener(SERVER_WAKING, update);
    return () => window.removeEventListener(SERVER_WAKING, update);
  }, []);

  if (!waking) return null;
  return (
    <div
      role="status"
      className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-center gap-2 bg-planet text-white px-4 py-3 text-center"
    >
      <Spinner />
      The store is opening. The first load can take about a minute.
    </div>
  );
}
