import { useState } from "react";
import { AlertTriangle, ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, Loader2, Menu, Plus, X, XCircle } from "lucide-react";
import { FAQ, SITE } from "./data/site.js";
import { findProduct, productPath, productTitle, products } from "./data/products.js";

// Google Apps Script web app: checks serials and receives contact messages (see google-apps-script/).
const SCRIPT_URL = import.meta.env.VITE_SCRIPT_URL || SITE.scriptUrl;

// The single product photo shown large in the hero.
const HERO_PRODUCT = "turinabol-10mg";

const t = {
  heroText:
    "In a world of empty promises, we deliver what matters: pharmaceutical-grade excellence with uncompromising integrity. Every product tells the truth. Every batch proves it.",
  pillars: [
    ["Tested", "Third-party tested"],
    ["Certified", "Tested in compliance with GMP"],
    ["Original", "Authenticity guaranteed"]
  ],
  verifyText:
    "It's just 6 characters, but they hold the weight of everything we stand for. Every genuine TORO Pharma product carries a unique serial number that connects directly to our batch records. Type it in. Get instant confirmation.",
  verifyNote: "If the numbers don't match, neither does our name.",
  contactText:
    "Product questions, verification help or business inquiries. Send us a message and leave an email or number where we can reply. Our team answers every message."
};

const PRINCIPLES = [
  ["Authenticity", "Every box carries a unique serial you can check on this site in seconds."],
  ["Packaging", "Sealed black and gold boxes with clear strength and route on the label."],
  ["Traceability", "Each serial links back to its batch, and repeat checks are flagged."],
  ["Protection", "A serial confirms as new only once, so copied codes are exposed."]
];

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

/* ---------- shared pieces ---------- */

function Container({ className, children }) {
  return <div className={cx("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>{children}</div>;
}

/** Thin gold rules with the bull in the middle: the brand's signature divider. */
function Emblem({ className, size = 34 }) {
  return (
    <div className={cx("flex items-center justify-center gap-5", className)} aria-hidden="true">
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-toro-champagne/70 sm:w-28" />
      <img src="/images/toro-pharma-bull-logo.webp" alt="" width={size} height={size} style={{ width: size, height: size }} />
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-toro-champagne/70 sm:w-28" />
    </div>
  );
}

function SectionHead({ kicker, title, children, center }) {
  return (
    <div className={cx("max-w-2xl", center && "mx-auto text-center")}>
      <p className="kicker">{kicker}</p>
      <h2 className="mt-5 font-serif text-[2.6rem] font-medium leading-[1.05] text-toro-ivory sm:text-5xl lg:text-6xl">{title}</h2>
      {children && <p className="mt-6 text-lg font-light leading-8 text-toro-ivory/70">{children}</p>}
    </div>
  );
}

const solidButton =
  "inline-flex items-center justify-center gap-3 bg-toro-champagne px-8 py-4 text-[13px] font-semibold uppercase tracking-[0.22em] text-toro-ink transition hover:bg-toro-ivory disabled:opacity-60";

function TextLink({ href, children }) {
  return (
    <a href={href} className="group inline-flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.22em] text-toro-ivory/80 transition hover:text-toro-ivory">
      <span className="border-b border-toro-champagne/50 pb-1 transition group-hover:border-toro-champagne">{children}</span>
      <ArrowRight size={16} className="text-toro-champagne transition group-hover:translate-x-1" />
    </a>
  );
}

const NAV = [
  ["Collection", "/#products"],
  ["Verify", "/#verify"],
  ["Our story", "/#about"],
  ["FAQ", "/#faq"],
  ["Contact", "/#contact"]
];

function Wordmark() {
  return (
    <a href="/" className="flex items-center gap-3" aria-label="TORO Pharma home">
      <img src="/images/toro-pharma-bull-logo.webp" alt="" width="34" height="34" className="h-[34px] w-[34px]" />
      <span className="leading-none">
        <span className="block font-serif text-2xl font-semibold tracking-[0.28em] text-toro-ivory">TORO</span>
        <span className="mt-1 block text-[10px] font-medium tracking-[0.5em] text-toro-champagne">PHARMA</span>
      </span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-toro-black/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Wordmark />
        <nav className="hidden items-center gap-9 lg:flex" aria-label="Main">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className="text-[13px] uppercase tracking-[0.2em] text-toro-ivory/70 transition hover:text-toro-champagne">
              {label}
            </a>
          ))}
        </nav>
        <a
          href="/#verify"
          className="hidden border border-toro-champagne/60 px-5 py-2.5 text-[13px] uppercase tracking-[0.2em] text-toro-champagne transition hover:bg-toro-champagne hover:text-toro-ink lg:inline-flex"
        >
          Verify a box
        </a>
        <button
          className="grid h-11 w-11 place-items-center text-toro-ivory lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-white/[0.06] bg-toro-black px-5 pb-8 pt-2 lg:hidden" aria-label="Mobile">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="block border-b border-white/[0.06] py-4 font-serif text-2xl text-toro-ivory">
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-toro-black py-16 text-center">
      <Container>
        <Emblem />
        <p className="mt-6 font-serif text-3xl tracking-[0.3em] text-toro-ivory">TORO</p>
        <p className="mt-1 text-[11px] tracking-[0.5em] text-toro-champagne">PHARMA</p>
        <nav className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-toro-ivory/60" aria-label="Products">
          {products.map((p) => (
            <a key={p.slug} href={productPath(p)} className="transition hover:text-toro-champagne">
              TORO {productTitle(p)}
            </a>
          ))}
        </nav>
        <nav className="mt-4 flex justify-center gap-8 text-sm text-toro-ivory/60" aria-label="Footer">
          <a href="/#verify" className="transition hover:text-toro-champagne">Verify a product</a>
          <a href="/#contact" className="transition hover:text-toro-champagne">Contact</a>
        </nav>
        <p className="mt-10 text-xs text-toro-ivory/40">© {new Date().getFullYear()} TORO Pharma. All rights reserved.</p>
      </Container>
    </footer>
  );
}

/* ---------- home page ---------- */

function Hero() {
  const hero = findProduct(HERO_PRODUCT) || products[0];
  const img = hero.images[0];
  return (
    <section id="home" className="relative overflow-hidden bg-toro-black pt-32 text-toro-ivory sm:pt-40">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_80%,rgba(201,162,107,0.14),transparent_70%)]" />
      <Container className="relative text-center">
        <div className="fade-up">
          <Emblem size={38} />
          <h1 className="mt-10">
            <span className="kicker block">TORO Pharma</span>
            <span className="mt-6 block font-serif text-[clamp(3rem,8.5vw,7.25rem)] font-medium leading-[0.95] tracking-[-0.01em]">
              The black standard
              <span className="block italic text-toro-champagne">of authenticity.</span>
            </span>
          </h1>
          <p className="mx-auto mt-8 max-w-xl text-lg font-light leading-8 text-toro-ivory/70">{t.heroText}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-10">
            <a href="#verify" className={solidButton}>Verify your box</a>
            <TextLink href="#products">Discover the collection</TextLink>
          </div>
        </div>

        <a href={productPath(hero)} className="fade-in-scale relative mx-auto mt-4 block w-full max-w-[560px]" aria-label={`TORO ${productTitle(hero)}`}>
          <img src={img.src} alt={img.alt} width={img.width} height={img.height} fetchpriority="high" className="spotlight w-full" />
        </a>
      </Container>

      <div className="relative border-y border-white/[0.06]">
        <Container className="grid grid-cols-3 divide-x divide-white/[0.08]">
          {t.pillars.map(([big, small]) => (
            <div key={big} className="px-2 py-7 text-center sm:py-9">
              <p className="font-serif text-2xl text-toro-ivory sm:text-3xl">{big}</p>
              <p className="mt-2 text-[13px] leading-5 text-toro-ivory/55 sm:text-sm">{small}</p>
            </div>
          ))}
        </Container>
      </div>
    </section>
  );
}

function ProductCard({ product }) {
  const img = product.images[0];
  return (
    <article className="group text-center">
      <a href={productPath(product)} className="block">
        <img
          src={img.small || img.src}
          alt={img.alt}
          width={img.width}
          height={img.height}
          loading="lazy"
          decoding="async"
          className="spotlight w-full transition duration-700 group-hover:scale-[1.04]"
        />
        <h3 className="-mt-3 font-serif text-2xl text-toro-ivory sm:text-3xl">{product.name}</h3>
        <p className="mt-2 text-[13px] uppercase tracking-[0.25em] text-toro-champagne">{product.strength}</p>
        <span className="mt-4 inline-block border-b border-transparent pb-1 text-[13px] uppercase tracking-[0.22em] text-toro-ivory/55 transition group-hover:border-toro-champagne group-hover:text-toro-ivory">
          Discover
        </span>
      </a>
    </article>
  );
}

function ProductGrid({ items }) {
  return (
    <div className="-mx-2 flex flex-wrap justify-center gap-y-14 sm:-mx-4">
      {items.map((p) => (
        <div key={p.slug} className="w-1/2 px-2 sm:px-4 lg:w-1/3">
          <ProductCard product={p} />
        </div>
      ))}
    </div>
  );
}

function Collection() {
  return (
    <section id="products" className="scroll-mt-20 bg-toro-black py-28 sm:py-36">
      <Container>
        <SectionHead kicker="The collection" title="The TORO Pharma range" center>
          Every TORO product ships in a sealed black and gold box with its own 6-character serial.
        </SectionHead>
        <div className="mt-16">
          <ProductGrid items={products} />
        </div>
      </Container>
    </section>
  );
}

/* ---------- verification ---------- */

const RESULT_VIEW = {
  success: { Icon: CheckCircle2, ink: "text-emerald-300", line: "border-emerald-400/40", title: "Original serial" },
  duplicated: { Icon: AlertTriangle, ink: "text-amber-200", line: "border-amber-300/40", title: "Original, but already checked" },
  fake: { Icon: XCircle, ink: "text-red-300", line: "border-red-400/40", title: "Code not found" },
  invalid: { Icon: AlertTriangle, ink: "text-toro-ivory", line: "border-white/20", title: "Invalid code" },
  busy: { Icon: AlertTriangle, ink: "text-toro-ivory", line: "border-white/20", title: "Please try again" },
  error: {
    Icon: AlertTriangle,
    ink: "text-toro-ivory",
    line: "border-white/20",
    title: "Check unavailable",
    fallback: "We couldn't reach the verification service. Please try again in a few minutes, or write to us through the contact form."
  }
};

function Verify() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const serial = code.replace(/\s+/g, "").toUpperCase();
    setResult(null);
    if (!serial) return;
    if (serial.length !== 6) {
      setResult({ status: "invalid", message_en: "The verification code must be exactly 6 characters." });
      return;
    }
    setLoading(true);
    try {
      // Plain GET with no custom headers, so the browser makes a simple cross-site request Google accepts.
      const response = await fetch(`${SCRIPT_URL}?serial=${encodeURIComponent(serial)}`);
      if (!response.ok) throw new Error("bad status");
      const data = await response.json();
      setResult(RESULT_VIEW[data.status] ? data : { status: "error" });
    } catch {
      setResult({ status: "error" });
    } finally {
      setLoading(false);
    }
  }

  const view = result && RESULT_VIEW[result.status];

  return (
    <section id="verify" className="scroll-mt-20 border-y border-white/[0.06] bg-toro-ink py-28 text-toro-ivory sm:py-36">
      <Container className="grid items-center gap-16 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <SectionHead kicker="Authenticity check" title="Verify before you trust.">
            {t.verifyText}
          </SectionHead>
          <p className="mt-10 border-l border-toro-champagne/60 pl-6 font-serif text-2xl italic leading-snug text-toro-ivory/90">{t.verifyNote}</p>
        </div>

        {/* A certificate: double gold frame. */}
        <div className="border border-toro-champagne/40 p-2">
          <div className="border border-toro-champagne/20 bg-toro-black px-6 py-10 text-center sm:px-12 sm:py-14">
            <Emblem size={28} />
            <form onSubmit={submit} className="mt-8">
              <label htmlFor="serial" className="kicker block">
                Serial number
              </label>
              <input
                id="serial"
                name="serial"
                value={code}
                maxLength={6}
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck="false"
                onChange={(e) => {
                  setCode(e.target.value.toUpperCase());
                  setResult(null);
                }}
                placeholder="XXXXXX"
                className="mx-auto mt-4 block w-full max-w-sm rounded-none border-0 border-b border-toro-champagne/40 bg-transparent py-3 pl-[0.45em] text-center font-serif text-4xl uppercase tracking-[0.45em] text-toro-ivory outline-none transition placeholder:text-toro-ivory/15 focus:border-toro-champagne sm:text-5xl"
              />
              <p className="mt-3 text-sm text-toro-ivory/50">Printed on the side of your TORO box</p>
              <button type="submit" disabled={loading} className={cx(solidButton, "mt-8 w-full max-w-sm")}>
                {loading && <Loader2 className="animate-spin" size={16} />}
                {loading ? "Checking" : "Verify"}
              </button>
            </form>

            <div aria-live="polite">
              {view && (
                <div className={cx("mx-auto mt-10 max-w-sm border-t pt-8", view.line)}>
                  <view.Icon className={cx("mx-auto", view.ink)} size={30} strokeWidth={1.5} />
                  <p className={cx("mt-4 font-serif text-3xl", view.ink)}>{view.title}</p>
                  <p className="mt-3 leading-7 text-toro-ivory/75">{result.message_en || view.fallback}</p>
                  {result.scanned_at && (
                    <dl className="mt-6 grid grid-cols-2 divide-x divide-white/10 border-t border-white/10 pt-5 text-sm">
                      <div>
                        <dt className="text-toro-ivory/50">First checked</dt>
                        <dd className="mt-1 text-toro-ivory">{result.scanned_at}</dd>
                      </div>
                      <div>
                        <dt className="text-toro-ivory/50">Times checked</dt>
                        <dd className="mt-1 text-toro-ivory">{String(result.checks || 1)}</dd>
                      </div>
                    </dl>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ---------- story ---------- */

function Story() {
  return (
    <section id="about" className="scroll-mt-20 bg-toro-black py-28 text-toro-ivory sm:py-36">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <p className="kicker">Who we are</p>
            <h2 className="mt-6 font-serif text-[2.6rem] font-medium leading-[1.08] sm:text-5xl lg:text-6xl">
              We don't ask for your trust. <span className="italic text-toro-champagne">We give you the tools to earn it.</span>
            </h2>
          </div>
          <div className="space-y-6 text-lg font-light leading-8 text-toro-ivory/70 lg:pt-12">
            <p>
              Forged in black. Defined in gold. Built on authenticity. We are a brand built for those who refuse to compromise, born from the gap
              between what the market promises and what it actually delivers.
            </p>
            <p>
              Every product we make carries the black standard of pharmaceutical-grade quality and the gold seal of verified authenticity. No fluff.
              No fakes. Just the real thing.
            </p>
          </div>
        </div>

        <dl className="mt-20 grid border-t border-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map(([title, text]) => (
            <div key={title} className="border-b border-white/[0.08] py-8 sm:pr-8 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0">
              <dt className="font-serif text-2xl text-toro-ivory">{title}</dt>
              <dd className="mt-3 leading-7 text-toro-ivory/60">{text}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

/* ---------- FAQ ---------- */

function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 border-t border-white/[0.06] bg-toro-ink py-28 text-toro-ivory sm:py-36">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHead kicker="FAQ" title="Questions, answered." />
        <div className="border-t border-white/[0.1]">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group border-b border-white/[0.1]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-7 font-serif text-2xl text-toro-ivory [&::-webkit-details-marker]:hidden">
                {q}
                <Plus className="shrink-0 text-toro-champagne transition duration-300 group-open:rotate-45" size={22} strokeWidth={1.5} />
              </summary>
              <p className="-mt-2 max-w-2xl pb-8 leading-8 text-toro-ivory/70">{a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------- contact: the only way to reach TORO ---------- */

function Contact() {
  const [state, setState] = useState("idle"); // idle | sending | sent | error

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const f = new FormData(form);
    setState("sending");
    try {
      // text/plain keeps this a simple request (no CORS preflight), which Apps Script accepts.
      const response = await fetch(SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "contact",
          name: f.get("name"),
          reply: f.get("reply"),
          subject: f.get("subject"),
          message: f.get("message"),
          website: f.get("website") // hidden trap field: real visitors leave it empty
        })
      });
      const data = await response.json();
      if (data.status !== "sent") throw new Error(data.status);
      form.reset();
      setState("sent");
    } catch {
      setState("error");
    }
  }

  const label = "kicker block !text-[12px]";
  return (
    <section id="contact" className="scroll-mt-20 bg-toro-black py-28 text-toro-ivory sm:py-36">
      <Container className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHead kicker="Contact" title="Write to us.">
          {t.contactText}
        </SectionHead>

        {state === "sent" ? (
          <div className="flex flex-col items-center justify-center border border-toro-champagne/30 p-12 text-center" aria-live="polite">
            <Emblem size={28} />
            <p className="mt-8 font-serif text-4xl">Thank you.</p>
            <p className="mt-3 text-toro-ivory/70">Your message has been received. We will reply using the details you left.</p>
            <button onClick={() => setState("idle")} className="mt-8 text-[13px] uppercase tracking-[0.22em] text-toro-champagne transition hover:text-toro-ivory">
              Send another message
            </button>
          </div>
        ) : (
          <form className="grid gap-9" onSubmit={submit}>
            <div className="grid gap-9 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className={label}>Name</label>
                <input id="contact-name" name="name" required maxLength={100} className="field-line text-lg" />
              </div>
              <div>
                <label htmlFor="contact-reply" className={label}>Email or phone for our reply</label>
                <input id="contact-reply" name="reply" required maxLength={120} className="field-line text-lg" />
              </div>
            </div>
            <div>
              <label htmlFor="contact-subject" className={label}>Subject</label>
              <input id="contact-subject" name="subject" maxLength={150} className="field-line text-lg" />
            </div>
            <div>
              <label htmlFor="contact-message" className={label}>Message</label>
              <textarea id="contact-message" name="message" required maxLength={3000} rows={4} className="field-line resize-y text-lg" />
            </div>
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
            {state === "error" && (
              <p className="border-l border-red-400/60 pl-4 text-red-200" aria-live="polite">
                Your message could not be sent. Please try again in a few minutes.
              </p>
            )}
            <div>
              <button type="submit" disabled={state === "sending"} className={cx(solidButton, "px-10")}>
                {state === "sending" && <Loader2 className="animate-spin" size={16} />}
                {state === "sending" ? "Sending" : "Send message"}
              </button>
            </div>
          </form>
        )}
      </Container>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
      <Verify />
      <Collection />
      <Story />
      <Faq />
      <Contact />
    </>
  );
}

/* ---------- product page ---------- */

function ProductPage({ product }) {
  const [active, setActive] = useState(0);
  const img = product.images[active];
  const others = products.filter((p) => p.slug !== product.slug);
  return (
    <>
      <section className="relative overflow-hidden bg-toro-black pb-24 pt-32 text-toro-ivory sm:pt-36">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_55%_at_28%_55%,rgba(201,162,107,0.12),transparent_70%)]" />
        <Container className="relative">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[13px] uppercase tracking-[0.18em] text-toro-ivory/50">
            <a href="/" className="transition hover:text-toro-champagne">Home</a>
            <ChevronRight size={13} />
            <a href="/#products" className="transition hover:text-toro-champagne">Collection</a>
            <ChevronRight size={13} />
            <span className="text-toro-ivory/80">{product.name}</span>
          </nav>

          <div className="mt-8 grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="fade-in-scale">
              <img src={img.src} alt={img.alt} width={img.width} height={img.height} fetchpriority="high" className="spotlight w-full" />
              {product.images.length > 1 && (
                <div className="mt-4 flex justify-center gap-3">
                  {product.images.map((im, i) => (
                    <button
                      key={im.src}
                      onClick={() => setActive(i)}
                      aria-label={`Show photo ${i + 1}`}
                      className={cx("h-16 w-16 overflow-hidden border transition", i === active ? "border-toro-champagne" : "border-white/10")}
                    >
                      <img src={im.small || im.src} alt="" loading="lazy" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="fade-up">
              <p className="kicker">{product.line}</p>
              <h1 className="mt-5 font-serif text-6xl font-medium leading-[0.95] sm:text-7xl">
                TORO {product.name}
                <span className="block italic text-toro-champagne">{product.strength}</span>
              </h1>
              <div className="mt-8 space-y-4 text-lg font-light leading-8 text-toro-ivory/70">
                {product.description.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
              <dl className="mt-10 border-t border-white/[0.1]">
                {product.details.map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-6 border-b border-white/[0.1] py-4">
                    <dt className="text-[13px] uppercase tracking-[0.18em] text-toro-ivory/50">{k}</dt>
                    <dd className="text-right font-serif text-xl text-toro-ivory">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-10">
                <a href="/#verify" className={solidButton}>Verify this box</a>
                <TextLink href="/#contact">Ask a question</TextLink>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {others.length > 0 && (
        <section className="border-t border-white/[0.06] bg-toro-ink py-28">
          <Container>
            <SectionHead kicker="The collection" title="Also from TORO" center />
            <div className="mt-16">
              <ProductGrid items={others} />
            </div>
          </Container>
        </section>
      )}
    </>
  );
}

function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center bg-toro-black pt-24 text-center text-toro-ivory">
      <Container>
        <Emblem />
        <h1 className="mt-10 font-serif text-6xl font-medium">
          Page <span className="italic text-toro-champagne">not found</span>
        </h1>
        <a href="/" className="mt-10 inline-flex items-center gap-3 text-[13px] uppercase tracking-[0.22em] text-toro-champagne transition hover:text-toro-ivory">
          <ArrowLeft size={16} /> Back to TORO Pharma
        </a>
      </Container>
    </section>
  );
}

/* ---------- router ---------- */

export function resolveRoute(path) {
  const clean = path.replace(/\/+$/, "") || "/";
  if (clean === "/") return { kind: "home" };
  const m = clean.match(/^\/products\/([a-z0-9-]+)$/);
  if (m && findProduct(m[1])) return { kind: "product", product: findProduct(m[1]) };
  return { kind: "notfound" };
}

export default function App({ path }) {
  const route = resolveRoute(path);
  return (
    <div className="min-h-screen bg-toro-black font-sans text-toro-ivory antialiased">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10000] focus:bg-toro-ivory focus:px-3 focus:py-2 focus:text-toro-ink">
        Skip to content
      </a>
      <Header />
      <main id="main">
        {route.kind === "home" && <HomePage />}
        {route.kind === "product" && <ProductPage product={route.product} />}
        {route.kind === "notfound" && <NotFound />}
      </main>
      <Footer />
    </div>
  );
}
