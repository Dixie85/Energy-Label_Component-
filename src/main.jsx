import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// Get ROOT element by Id 
const container = document.getElementById("cdo-de-tv1");

// Conditional 'if' check to avoid error if element not found
if (container) {
  // Get the SKUs passed along with the ROOT element
  const skusData = container.dataset.skus;

  //Conditional "if-else" check. If skusData is present, proside with fetching data.
  if (skusData) {
    const skus = skusData.split(",");

    createRoot(container).render(
      <StrictMode>
        <App skus={skus} />
      </StrictMode>
    );
  } else {
    // Use as a fallback! For dev purposes using H2, in prod use empty 
    // container or a styled placeholder.
    createRoot(container).render(<h2>No data provided</h2>);
  }
}
