import { Link } from "react-router-dom";
import useTitle from "../hooks/useTitle";

export default function NotFound() {
  useTitle("Page not found");
  return (
    <div className="page page-top">
      <h1>This page isn&apos;t here</h1>
      <p className="mt-4">The link may be old, or the piece may no longer be sold.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/men" className="btn">
          Shop men
        </Link>
        <Link to="/women" className="btn">
          Shop women
        </Link>
      </div>
    </div>
  );
}
