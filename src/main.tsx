import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import CounterContextProvider from "./context/CounterContext.tsx";
import "./redux/slice/products.ts";
import { Provider } from "react-redux";
import store from "./redux/store.ts";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <CounterContextProvider>
        <App />
      </CounterContextProvider>
    </Provider>
  </StrictMode>
);
