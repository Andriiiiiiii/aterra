import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { CmsContentProvider } from "./cms/CmsContentContext";
import "./fonts.css";
import "./styles.css";
import "./mobile-parity.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <CmsContentProvider>
      <App />
    </CmsContentProvider>
  </React.StrictMode>
);
