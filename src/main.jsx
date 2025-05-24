import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles/global.css";

createRoot(document.getElementById("root")).render(
  // <StrictMode>
  <>
    <div className="container-modal"></div>
    <App />
  </>
  // </StrictMode>,
);
