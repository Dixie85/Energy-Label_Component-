import { lazy, Suspense, useCallback, useState } from "react";
import "./productCards.css";
const ProductInfoCard = lazy(() => import("./ProductInfoCard"));

const ProductCard = ({ product }) => {
  const [showInfoCard, setShowInfoCard] = useState(false);

  // Function used on "Mer info" and "Tillbaka" buttons to toggle the showInfoCard state
  const handleToggleInfoCard = useCallback(() => {
    setShowInfoCard((prev) => !prev);
  }, []);

  return (
    <>
      {/* Conditional check. If showInfoCard state is shown or not (true or false). */}
      {showInfoCard ? (
        <Suspense fallback={<div>Loading...</div>}>
          <ProductInfoCard
            product={product}
            setShowInfoCard={setShowInfoCard}
          />
        </Suspense>
      ) : (
        <article className="cdo-de-tv1-product-card">
          <div className="cdo-de-tv1-product-card-image-wrapper">
            <img
              src={product.modelList[0].thumbUrl}
              alt={product.modelList[0].thumbUrlAlt}
              aria-labelledby={product.productCode}
            />
          </div>

          <div className="cdo-de-tv1-product-card-text-wrapper">
            <h4 id={product.productCode}>{product.modelList[0].displayName}</h4>
            <p>{product.priceFormatted}</p>
          </div>

          <div className="cdo-de-tv1-product-card-button-wrapper">
            <button
              className="cdo-de-tv1-product-card__info-button"
              onClick={() => handleToggleInfoCard()}
            >
              Mer info
            </button>

            <a
              href={`https://www.samsung.com/${product.modelList[0].configuratorUrl}`}
              className="cdo-de-tv1-product-card__buynow-anchor"
            >
              Köp nu
            </a>
          </div>
        </article>
      )}
    </>
  );
};

export default ProductCard;
