import React, { Suspense, lazy } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

const ADMIN_PATH = "/toro-control-9487";
const root = document.getElementById("root");
const path = window.location.pathname;

if (path.replace(/\/+$/, "") === ADMIN_PATH) {
  const AdminPanel = lazy(() => import("./AdminPanel.jsx"));
  createRoot(root).render(
    <Suspense fallback={null}>
      <AdminPanel />
    </Suspense>
  );
} else if (root.hasChildNodes()) {
  // Page was prerendered at build time: attach React to the existing HTML.
  hydrateRoot(root, <App path={path} />);
} else {
  createRoot(root).render(<App path={path} />);
}
