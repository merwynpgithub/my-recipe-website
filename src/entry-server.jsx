// Used only at build time by scripts/prerender.js, never in the browser.
// It renders the app for one URL to an HTML string.
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";

import App from "./App";
import { CATEGORIES } from "./data/categories";
import { RECIPES, recipePath } from "./data/recipes";

export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>
  );
}

// Every page that should get its own HTML file. New recipes and categories
// are picked up automatically from the data files.
export function routes() {
  return [
    "/",
    "/recipes",
    "/holistic-tips",
    "/holistic-tips/religion-and-spirituality",
    "/contact",
    ...CATEGORIES.map((category) => category.to),
    ...RECIPES.map(recipePath).filter(Boolean),
  ];
}
