import { useEffect, useState } from "react";
import "./App.css";
import { fetchProductsData } from "./lib/fetch";
import ProductCard from "./components/productCards/ProductCard";

function App(params) {
  const { skus } = params;
  const [productData, setProductData] = useState(null);

  // useEfect runs ones on render, fetces and stores the data in a state.
  useEffect(() => {
    const effectAsyncFun = async () => {
      setProductData(await fetchProductsData(skus));
    };
    effectAsyncFun();
  }, []);

  if(!productData) {
    return (
      <section className="cdo-de-tv1-container-wrapper">
        <h2>Laddar...</h2>
      </section>
    )
  }

  return (
    <section className="cdo-de-tv1-container-wrapper">
      <div className="cdo-de-tv1-container">
        
        {/* // Conditional check. If data is available render it, otherwise render fallback. */}
        {productData.length > 0 ? (
          <>
            {productData.map((product) => (
              <ProductCard key={product.productCode} product={product} />
            ))}
          </>
        ) : (
          <h2>Kunde inte hämta produkter. Försök igen senare.</h2>
        )}
        
      </div>
    </section>
  );
}

export default App;

