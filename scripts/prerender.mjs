// After `vite build`, writes a real HTML file for every page plus sitemap.xml and robots.txt,
// so search engines see the full content and product images without running JavaScript.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const dist = path.resolve("dist");

// Safety net: never publish serial lists or databases. Anything in public/ is copied to the live site.
const forbidden = fs
  .readdirSync(dist, { recursive: true })
  .filter((f) => /\.(csv|db|sqlite|xlsx?)$|serial|\.env/i.test(String(f)));
if (forbidden.length) {
  fs.rmSync(dist, { recursive: true, force: true });
  console.error(`\nBUILD STOPPED: these files must not be published:\n  ${forbidden.join("\n  ")}\nMove them out of public/ (e.g. to private/) and build again.\n`);
  process.exit(1);
}
const ssr = path.resolve("dist-ssr");
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const { render, routes, products, productPath, SITE } = await import(pathToFileURL(path.join(ssr, "entry-server.js")).href);

function write(route, file) {
  const { html, head } = render(route);
  const page = template.replace("<!--app-head-->", head).replace("<!--app-html-->", html);
  const out = path.join(dist, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, page);
  console.log("prerendered", route, "->", file);
}

for (const route of routes) write(route, route === "/" ? "index.html" : path.join(route, "index.html"));
write("/404", "404.html");

const today = new Date().toISOString().slice(0, 10);
const homeImages = products.map((p) => p.images[0]);
const urlEntry = (loc, images) => `  <url>
    <loc>${SITE.url}${loc}</loc>
    <lastmod>${today}</lastmod>
${images.map((im) => `    <image:image><image:loc>${SITE.url}${im.src}</image:loc></image:image>`).join("\n")}
  </url>`;

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${[urlEntry("/", homeImages), ...products.map((p) => urlEntry(productPath(p), p.images))].join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);
fs.writeFileSync(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
fs.rmSync(ssr, { recursive: true, force: true });
console.log("wrote sitemap.xml and robots.txt");
