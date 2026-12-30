import { useEffect } from "react";

export default function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | MARS` : "MARS: clothing in layers";
  }, [title]);
}
