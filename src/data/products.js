// The product catalogue. To add a product:
// 1. Put its photos in public/images/ with descriptive names,
//    e.g. toro-pharma-<product>-<strength>.webp (the file name helps Google Images).
// 2. Add an entry below. `slug` becomes the page address: /products/<slug>/
// 3. Run `npm run build` (the sitemap and product pages are generated from this list).
//
// `alt` is what Google reads for each photo: describe what is in the picture.
// `nameAr` (optional) is shown on the product page and helps Arabic searches.

export const products = [
  {
    slug: "anabol-50mg",
    name: "Anabol",
    nameAr: "تورو أنابول 50 ملغ",
    strength: "50 mg",
    form: "Oral use",
    line: "Oral range",
    summary: "TORO Anabol 50 mg, for oral use only. Sealed box with a unique 6-character serial.",
    description: [
      "TORO Anabol 50 mg comes in the black and gold TORO box, for oral use only.",
      "Every box carries a unique 6-character serial. Enter it on the verification section of this site to confirm the box was issued by TORO Pharma."
    ],
    details: [
      ["Strength", "50 mg"],
      ["Route", "Oral use only"],
      ["Packaging", "Sealed box"],
      ["Authenticity", "6-character serial on every box"]
    ],
    images: [
      {
        src: "/images/toro-pharma-anabol-50mg.webp",
        small: "/images/toro-pharma-anabol-50mg-500.webp",
        width: 1000,
        height: 1023,
        alt: "TORO Pharma Anabol 50 mg box, front label, black and gold (تورو فارما أنابول 50 ملغ)"
      },
      {
        src: "/images/toro-pharma-anabol-50mg-box.webp",
        width: 900,
        height: 1000,
        alt: "TORO Pharma Anabol 50 mg packaging with the gold bull logo"
      }
    ]
  },
  oralTablets("anapolon-50mg", "Anapolon", "50 mg", "تورو أنابولون 50 ملغ"),
  oralTablets("anavar-10mg", "Anavar", "10 mg", "تورو أنافار 10 ملغ"),
  oralTablets("clenbutrol-40mcg", "Clenbutrol", "40 mcg", "تورو كلينبوترول 40 ميكروغرام"),
  oralTablets("dianabol-10mg", "Dianabol", "10 mg", "تورو ديانابول 10 ملغ"),
  oralTablets("stanazol-10mg", "Stanazol", "10 mg", "تورو ستانازول 10 ملغ"),
  oralTablets("turinabol-10mg", "Turinabol", "10 mg", "تورو تورينابول 10 ملغ")
];

// Boxes of 5 sachets x 20 tablets, as printed on the TORO oral range packaging.
// Photo files: public/images/toro-pharma-<slug>.webp (+ -500.webp for cards).
function oralTablets(slug, name, strength, nameAr) {
  return {
    slug,
    name,
    nameAr,
    strength,
    form: "Oral tablets",
    line: "Oral range",
    summary: `TORO ${name} ${strength} tablets. Box of 100 tablets (5 sachets x 20), for oral use only.`,
    description: [
      `TORO ${name} ${strength} comes in the black and gold TORO box: 5 sachets of 20 tablets, 100 tablets in total. For oral use only. Professional use only.`,
      "Every box carries a unique 6-character serial. Enter it on the verification section of this site to confirm the box was issued by TORO Pharma."
    ],
    details: [
      ["Strength", `${strength} per tablet`],
      ["Pack", "100 tablets (5 x 20)"],
      ["Route", "Oral use only"],
      ["Authenticity", "6-character serial on every box"]
    ],
    images: [
      {
        src: `/images/toro-pharma-${slug}.webp`,
        small: `/images/toro-pharma-${slug}-500.webp`,
        width: 1000,
        height: 1000,
        alt: `TORO Pharma ${name} ${strength} box, 100 tablets, black and gold packaging (${nameAr})`
      }
    ]
  };
}

export const findProduct = (slug) => products.find((p) => p.slug === slug);
export const productPath = (p) => `/products/${p.slug}/`;
export const productTitle = (p) => `${p.name} ${p.strength}`;
