// Used only at build time to turn each page into ready HTML (see scripts/prerender.mjs).
import { renderToString } from "react-dom/server";
import App, { resolveRoute } from "./App.jsx";
import { headFor } from "./seo.js";
import { productPath, products } from "./data/products.js";
import { SITE } from "./data/site.js";

export const routes = ["/", ...products.map(productPath)];
export { products, productPath, SITE };

export function render(path) {
  return {
    html: renderToString(<App path={path} />),
    head: headFor(resolveRoute(path))
  };
}
