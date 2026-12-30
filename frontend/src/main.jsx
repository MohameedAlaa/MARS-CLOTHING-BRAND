import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";
import { BagProvider } from "./context/BagContext";
import { CatalogueProvider } from "./context/CatalogueContext";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <CatalogueProvider>
        <BagProvider>
          <App />
        </BagProvider>
      </CatalogueProvider>
    </AuthProvider>
  </StrictMode>,
);
