// Builds the <head> tags and JSON-LD structured data for each page.
import { FAQ, SITE } from "./data/site.js";
import { productPath, productTitle, products } from "./data/products.js";

const abs = (p) => (p.startsWith("http") ? p : SITE.url + p);
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;

const organization = {
  "@type": "Organization",
  "@id": `${SITE.url}/#organization`,
  name: SITE.name,
  alternateName: "تورو فارما",
  url: SITE.url,
  logo: abs(SITE.logo),
  contactPoint: {
    "@type": "ContactPoint",
    telephone: SITE.phone,
    contactType: "customer support",
    availableLanguage: ["Arabic", "English"]
  }
};

function tags({ title, description, path, image, imageAlt, type = "website", jsonld = [], noindex = false, preload }) {
  const url = abs(path);
  return [
    ...(preload ? [`<link rel="preload" as="image" href="${preload}" fetchpriority="high" />`] : []),
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    noindex ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:site_name" content="${esc(SITE.name)}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${abs(image)}" />`,
    `<meta property="og:image:alt" content="${esc(imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...jsonld.map(ld)
  ].join("\n    ");
}

export function headFor(route) {
  if (route.kind === "product") {
    const p = route.product;
    const name = `TORO ${productTitle(p)}`;
    return tags({
      title: `${name} | TORO Pharma`,
      description: p.summary,
      path: productPath(p),
      image: p.images[0].src,
      imageAlt: p.images[0].alt,
      type: "product",
      preload: p.images[0].src,
      jsonld: [
        {
          "@context": "https://schema.org",
          "@type": "Product",
          name,
          ...(p.nameAr ? { alternateName: p.nameAr } : {}),
          description: p.description.join(" "),
          image: p.images.map((im) => abs(im.src)),
          brand: { "@type": "Brand", name: SITE.name },
          manufacturer: { "@id": `${SITE.url}/#organization` },
          url: abs(productPath(p))
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
            { "@type": "ListItem", position: 2, name: "Products", item: abs("/#products") },
            { "@type": "ListItem", position: 3, name, item: abs(productPath(p)) }
          ]
        }
      ]
    });
  }
  if (route.kind === "notfound") {
    return tags({ title: "Page not found | TORO Pharma", description: SITE.description, path: "/404", image: SITE.ogImage, imageAlt: SITE.name, noindex: true });
  }
  return tags({
    title: "TORO Pharma | Official site and product verification",
    description: SITE.description,
    path: "/",
    image: SITE.ogImage,
    imageAlt: "TORO Pharma logo and Anabol 50 mg box",
    preload: (products[0]?.images[1] || products[0]?.images[0])?.src,
    jsonld: [
      { "@context": "https://schema.org", ...organization },
      { "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, alternateName: "تورو فارما", url: SITE.url, publisher: { "@id": `${SITE.url}/#organization` } },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } }))
      },
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: products.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs(productPath(p)), name: `TORO ${productTitle(p)}` }))
      }
    ]
  });
}
