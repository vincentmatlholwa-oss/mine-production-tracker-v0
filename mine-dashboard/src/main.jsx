import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ProductionProvider } from "./context/ProductionContext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <ProductionProvider>
    <App />
  </ProductionProvider>
);