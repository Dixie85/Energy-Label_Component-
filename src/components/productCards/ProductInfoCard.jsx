import { lazy, useMemo } from "react";
const EnergyAClassSVGIcon = lazy(() => import("../EnergyAClassSVGIcon"));
const EnergyBClassSVGIcon = lazy(() => import("../EnergyBClassSVGIcon"));

const ProductInfoCard = ({ product, setShowInfoCard }) => {
  // A Map object storing the Energy Icon components for dynamic rendering
  const energyIcons = useMemo(() => new Map(), []);
  energyIcons.set("A", <EnergyAClassSVGIcon />);
  energyIcons.set("B", <EnergyBClassSVGIcon />);

  return (
    <article className="cdo-de-tv1-product-card">
      <div className="cdo-de-tv1-product-card-infotext-wrapper">
        <div>
          <h4>Modell:</h4>
          <p>{product.modelList[0].displayName}</p>
          <p>{product.modelList[0].modelCode}</p>
        </div>
        <div>
          <h4>Färg:</h4>
          <div>
            <span></span>
            <p>{product.modelList[0].fmyChipList[0].fmyChipLocalName}</p>
          </div>
        </div>
        <div>
          <h4>Mobilt minne:</h4>
          <p>{product.modelList[0].fmyChipList[1].fmyChipLocalName}</p>
        </div>
        <div>
          <a
            href={product.modelList[0].energyFileUrl}
            target="_blank"
            aria-label={`Länk till PDF-fil som innehåller produktens energiklassmärkning ${product.modelList[0].energyLabelGrade}, länken öppnas i ett nytt fönster.`}
          >
            {energyIcons.get(product.modelList[0].energyLabelGrade)}
          </a>
          <a
            href={product.modelList[0].ficheFileUrl}
            target="_blank"
            aria-label="Länk till PDF-fil som innehåller produktinformationsblad, länken öppnas i ett nytt fönster."
          >
            Produktinformationsblad
          </a>
        </div>
      </div>

      <div className="cdo-de-tv1-product-card-button-wrapper">
        <button className="cdo-de-tv1-product-card__back-button" onClick={() => setShowInfoCard()}>
          Tillbaka
        </button>
      </div>
    </article>
  );
};

export default ProductInfoCard;
