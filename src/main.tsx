import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import CounterContextProvider from "./context/CounterContext.tsx";
import ProductContextProvider from "./context/ProductContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CounterContextProvider>
      <ProductContextProvider>
        <App />
      </ProductContextProvider>
    </CounterContextProvider>
  </StrictMode>
);
