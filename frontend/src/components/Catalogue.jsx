import { useCatalogue } from "../context/CatalogueContext";
import { errorMessage } from "../lib/errors";
import Notice from "./ui/Notice";
import { PageLoader } from "./ui/Spinner";

/** Renders `children(products)` once the range has loaded. */
export default function Catalogue({ children }) {
  const { products, error, reload } = useCatalogue();
  if (products) return children(products);
  if (!error) return <PageLoader label="Loading the clothes" />;
  return (
    <div className="page page-top">
      <Notice onRetry={reload}>{errorMessage(error)}</Notice>
    </div>
  );
}
