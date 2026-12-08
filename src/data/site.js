// Site-wide facts used by the pages, the SEO tags and the sitemap.
export const SITE = {
  url: "https://toropharma.net",
  name: "TORO Pharma",
  tagline: "Pharmaceutical-grade products with a serial on every box",
  description:
    "TORO Pharma official website. See the TORO oral range, including Anavar, Dianabol, Turinabol, Anapolon, Stanazol and Clenbutrol, and check that your box is genuine with its 6-character serial.",
  phone: "+963957257941",
  phoneDisplay: "+963 957 257 941",
  whatsappText: "مرحبا",
  logo: "/images/icon-512.png",
  ogImage: "/images/toro-pharma-og.jpg",
  // Public address of the Google Apps Script that checks serials. Not secret: the sheet behind it stays private.
  verifyUrl: "https://script.google.com/macros/s/AKfycbwdIFCVgl8-Ws5heYHSAsfaQUFDTTHFcityqmN3AhrmGWN1NMXxzDp95d_a6d9Z3qRdnA/exec"
};

export const whatsappUrl = (text = SITE.whatsappText) =>
  `https://wa.me/${SITE.phone.replace("+", "")}?text=${encodeURIComponent(text)}`;

// Shown on the home page and sent to Google as FAQ structured data.
export const FAQ = [
  [
    "How do I check that my TORO product is original?",
    "Find the 6-character serial printed on the TORO box and enter it in the verification section of this site. The result tells you if the serial was issued by TORO Pharma."
  ],
  [
    "What does \"already checked\" mean?",
    "Each serial confirms as new only once. If you are checking a sealed box for the first time and see this message, the code may have been copied. Contact us on WhatsApp with a photo of the box."
  ],
  [
    "What if the serial is not found?",
    "Check that you typed all 6 characters correctly, with no spaces. If it is still not found, the product was not issued by TORO Pharma. Please contact us before using it."
  ],
  [
    "How can I contact TORO Pharma?",
    "Message TORO support on WhatsApp at +963 957 257 941 for product questions, verification help and business inquiries."
  ]
];
