import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "./index.css";

const container = document.getElementById("root");
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Built pages arrive with their HTML already filled in by scripts/prerender.js,
// so React takes over that HTML. If a host serves another page's file for this
// URL (or in `npm run dev`, where the page starts empty), React renders afresh.
const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";

if (container.hasChildNodes() && container.dataset.path === currentPath) {
  hydrateRoot(container, app);
} else {
  container.replaceChildren();
  // React adds this page's own title and description, so drop any left in the HTML.
  document.querySelectorAll('head > title, meta[name="description"]').forEach((tag) => tag.remove());
  createRoot(container).render(app);
}