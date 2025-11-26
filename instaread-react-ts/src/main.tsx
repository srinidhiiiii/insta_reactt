import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./tailwind.css";
import "./styles/forms.css";

// For local development, use 'root', for WordPress use 'instaread-admin-root'
const rootElement = document.getElementById("instaread-admin-root") || document.getElementById("root");
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
