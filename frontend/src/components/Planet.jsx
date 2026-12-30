import { useEffect, useRef } from "react";
import { drawPlanet } from "../lib/planet";

/** A canvas with the planet on it. `frame` is explained in lib/planet.js and must not change. */
export default function Planet({ frame, onReady, className = "" }) {
  const canvas = useRef(null);
  const ready = useRef(onReady);

  useEffect(() => {
    let stop;
    let gone = false;
    const begin = async () => {
      const end = await drawPlanet(canvas.current, frame, { onReady: () => !gone && ready.current?.() });
      if (gone) end?.();
      else stop = end;
    };
    // The map is fetched when the planet is about to be needed, not before.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        begin();
      },
      { rootMargin: "600px" },
    );
    near.observe(canvas.current);
    return () => {
      gone = true;
      near.disconnect();
      stop?.();
    };
  }, [frame]);

  return <canvas ref={canvas} aria-hidden="true" className={className} />;
}
