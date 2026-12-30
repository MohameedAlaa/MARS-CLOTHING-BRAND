import { errorMessage } from "../../lib/errors";

export default function LoadError({ error, onRetry }) {
  return (
    <div role="alert" className="py-12">
      <p className="text-lg">{errorMessage(error)}</p>
      <button type="button" onClick={onRetry} className="btn-line mt-5">
        Try again
      </button>
    </div>
  );
}
