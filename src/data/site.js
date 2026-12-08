// Site-wide facts used by the pages, the SEO tags and the sitemap.
// The site shows no phone, email or WhatsApp: customers reach TORO only through the contact form.
export const SITE = {
  url: "https://toropharma.net",
  name: "TORO Pharma",
  tagline: "Pharmaceutical-grade products with a serial on every box",
  description:
    "TORO Pharma official website. See the TORO oral range, including Anavar, Dianabol, Turinabol, Anapolon, Stanazol and Clenbutrol, and check that your box is genuine with its 6-character serial.",
  logo: "/images/icon-512.png",
  ogImage: "/images/toro-pharma-og.jpg",
  // Public address of the Google Apps Script that checks serials and receives contact messages.
  // Not secret: the sheet behind it stays private.
  scriptUrl: "https://script.google.com/macros/s/AKfycbxNe24QC9GcZIbntgHAnazVqT5XUik4y4u44qrSdJhR-Qi2FBjmO8ZsCgKD3kJzFD4DkQ/exec"
};

// Shown on the home page and sent to Google as FAQ structured data.
export const FAQ = [
  [
    "How do I check that my TORO product is original?",
    "Find the 6-character serial printed on the TORO box and enter it in the verification section of this site. The result tells you if the serial was issued by TORO Pharma."
  ],
  [
    "What does \"already checked\" mean?",
    "Each serial confirms as new only once. If you are checking a sealed box for the first time and see this message, the code may have been copied. Tell us through the contact form."
  ],
  [
    "What if the serial is not found?",
    "Check that you typed all 6 characters correctly, with no spaces. If it is still not found, the product was not issued by TORO Pharma. Please contact us before using it."
  ],
  [
    "How can I contact TORO Pharma?",
    "Use the contact form at the bottom of this page. Leave an email or number where we can reply, and our team will get back to you."
  ]
];
