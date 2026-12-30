import Catalogue from "../components/Catalogue";
import OutfitBuilder from "../components/OutfitBuilder";
import useTitle from "../hooks/useTitle";

export default function Outfit() {
  useTitle("Build an outfit");
  return (
    <Catalogue>
      {(products) => (
        <div className="bg-mist-light">
          <div className="page page-top">
            <h1 className="sr-only">Build an outfit</h1>
            <OutfitBuilder products={products} />
          </div>
        </div>
      )}
    </Catalogue>
  );
}
