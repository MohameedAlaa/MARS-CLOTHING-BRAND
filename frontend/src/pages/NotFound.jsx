import { Link } from "react-router-dom";
import useTitle from "../hooks/useTitle";

export default function NotFound({ what = "There is nothing at this address" }) {
  useTitle("Not found");
  return (
    <div className="page py-20 sm:py-28">
      <h1 className="max-w-[16ch] text-display">{what}</h1>
      <p className="soft mt-5 text-lg">It may have been moved, or sold out for good.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/men" className="btn-main">
          Shop men
        </Link>
        <Link to="/women" className="btn-main">
          Shop women
        </Link>
      </div>
    </div>
  );
}
