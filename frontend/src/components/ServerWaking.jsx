import { useEffect, useState } from "react";
import { SERVER_WAKING } from "../services/api";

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
    <p role="status" className="bg-rim px-5 py-2 text-center text-sm font-medium">
      The store is waking up. The first visit can take about a minute.
    </p>
  );
}
