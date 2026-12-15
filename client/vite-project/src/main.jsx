
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import { BusinessSettingsProvider } from "../src/context/BusinessSettingsContext";
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
   <BusinessSettingsProvider>
        <App />
      </BusinessSettingsProvider>
    </BrowserRouter>
  </React.StrictMode>
);
