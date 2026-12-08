import { useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FileText,
  Fingerprint,
  FlaskConical,
  Loader2,
  LockKeyhole,
  Menu,
  PackageCheck,
  Search,
  Send,
  ShieldCheck,
  X,
  XCircle
} from "lucide-react";
import { FAQ, SITE } from "./data/site.js";
import { findProduct, productPath, productTitle, products } from "./data/products.js";

// Google Apps Script web app: checks serials and receives contact messages (see google-apps-script/).
const SCRIPT_URL = import.meta.env.VITE_SCRIPT_URL || SITE.scriptUrl;

const t = {
  heroLabel: "We're Here When You Need Us",
  heroTitleA: "Black, gold, and built around",
  heroTitleB: "authenticity",
  heroText:
    "In a world of empty promises, we deliver what matters: pharmaceutical-grade excellence with uncompromising integrity. Every product tells the truth. Every batch proves it.",
  stats: [
    [FlaskConical, "Tested", "Third-party tested"],
    [BadgeCheck, "Certified", "Tested in compliance with GMP"],
    [ShieldCheck, "Original", "Authenticity guaranteed"]
  ],
  aboutLabel: "Who we are",
  aboutTitle: "Forged in black. Defined in gold. Built on authenticity.",
  aboutText:
    "We are a brand built for those who refuse to compromise. Born from the gap between what the market promises and what it actually delivers. Every product we make carries the black standard of pharmaceutical-grade quality and the gold seal of verified authenticity. We don't ask for your trust. We give you the tools to earn it yourself. No fluff. No fakes. Just the real thing.",
  productsLabel: "Products",
  productsTitle: "The TORO Pharma range",
  productsText: "Every TORO product ships in a sealed black and gold box with its own 6-character serial.",
  verifyLabel: "Authenticity check",
  verifyTitle: "Check a 6-character serial number before trusting the package.",
  verifyText:
    "It's just 6 characters, but they hold the weight of everything we stand for. Every genuine TORO Pharma product carries a unique serial number that connects directly to our batch records. Type it in. Get instant confirmation.",
  verifyNote: "If the numbers don't match, neither does our name.",
  contactLabel: "Contact",
  contactTitle: "Talk to TORO support",
  contactText:
    "Product questions, verification help or business inquiries. Send us a message and leave an email or number where we can reply. Our team answers every message."
};

const FEATURES = [
  [ShieldCheck, "Authenticity", "Every box carries a unique serial you can check on this site in seconds."],
  [PackageCheck, "Packaging", "Sealed black and gold boxes with clear strength and route on the label."],
  [Fingerprint, "Traceability", "Each serial links back to its batch, and repeat checks are flagged."],
  [LockKeyhole, "Protection", "A serial confirms as new only once, so copied codes are exposed."]
];

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

/* ---------- shared pieces ---------- */

function Container({ className, children }) {
  return <div className={cx("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}>{children}</div>;
}

function SectionLabel({ children }) {
  return (
    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-toro-gold/40 bg-toro-gold/10 px-4 py-2 text-sm font-semibold text-toro-goldLight">
      <span className="h-2 w-2 rounded-full bg-toro-goldLight shadow-[0_0_22px_rgba(215,163,93,0.9)]" />
      {children}
    </div>
  );
}

const NAV = [
  ["Verify", "/#verify"],
  ["Products", "/#products"],
  ["About", "/#about"],
  ["FAQ", "/#faq"],
  ["Contact", "/#contact"]
];

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/75 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="/" className="flex items-center gap-3" aria-label="TORO Pharma home">
          <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border border-toro-gold/40 bg-black shadow-gold">
            <img src="/images/toro-pharma-bull-logo.webp" alt="" width="40" height="40" className="h-10 w-10" />
          </div>
          <div className="leading-none">
            <p className="text-xl font-black tracking-[0.22em] text-white">TORO</p>
            <p className="mt-1 text-[11px] font-semibold tracking-[0.38em] text-toro-goldLight">PHARMA</p>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className="text-sm font-semibold text-zinc-300 transition hover:text-toro-goldLight">
              {label}
            </a>
          ))}
        </nav>

        <a href="/#verify" className="hidden rounded-full bg-toro-gold px-5 py-2.5 text-sm font-black text-black transition hover:bg-toro-goldLight md:inline-flex">
          Verify code
        </a>

        <button
          className="rounded-xl border border-white/10 p-2 text-white md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-black px-4 py-4 md:hidden" aria-label="Mobile">
          <div className="flex flex-col gap-2">
            {NAV.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-zinc-200 hover:bg-white/5">
                {label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black py-10 text-white">
      <Container className="flex flex-col gap-4 text-sm text-zinc-400 md:flex-row md:items-center md:justify-between">
        <p className="shrink-0">© {new Date().getFullYear()} TORO Pharma. All rights reserved.</p>
        <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
          {products.map((p) => (
            <a key={p.slug} href={productPath(p)} className="hover:text-toro-goldLight">
              TORO {productTitle(p)}
            </a>
          ))}
          <a href="/#verify" className="hover:text-toro-goldLight">Verify a product</a>
          <a href="/#contact" className="hover:text-toro-goldLight">Contact</a>
        </nav>
      </Container>
    </footer>
  );
}

/* ---------- home page ---------- */

function Hero() {
  return (
    <section id="home" className="noise relative isolate overflow-hidden bg-toro-black pt-24 text-white lg:min-h-screen">
      <div className="absolute left-1/2 top-20 -z-10 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-toro-gold/20 blur-3xl" />
      <div className="absolute -right-40 bottom-8 -z-10 h-[28rem] w-[28rem] rounded-full bg-toro-gold/10 blur-3xl" />
      <Container className="grid items-center gap-12 py-14 lg:min-h-[calc(100vh-6rem)] lg:grid-cols-[1.05fr_0.95fr]">
        <div className="fade-up">
          <h1>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-toro-gold/40 bg-toro-gold/10 px-4 py-2 text-sm font-semibold tracking-normal text-toro-goldLight">
              <span className="h-2 w-2 rounded-full bg-toro-goldLight shadow-[0_0_22px_rgba(215,163,93,0.9)]" />
              TORO Pharma<span className="hidden sm:inline"> · {t.heroLabel}</span>
            </span>
            <span className="block max-w-4xl text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              {t.heroTitleA} <span className="gold-text">{t.heroTitleB}</span>.
            </span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-300">{t.heroText}</p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href="#verify" className="inline-flex items-center justify-center gap-2 rounded-full bg-toro-gold px-7 py-4 font-black text-black transition hover:bg-toro-goldLight">
              <ShieldCheck size={18} /> Check authenticity
            </a>
            <a href="#products" className="inline-flex items-center justify-center gap-2 rounded-full border border-toro-gold/50 bg-white/5 px-7 py-4 font-bold text-white transition hover:bg-white/10">
              Explore products <ArrowRight size={18} />
            </a>
          </div>
          <div className="mt-10 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
            {t.stats.map(([Icon, big, small]) => (
              <div key={big} className="rounded-3xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur transition hover:border-toro-gold/50">
                <p className="flex items-center gap-2 text-2xl font-black text-toro-goldLight">
                  <Icon size={22} strokeWidth={2.4} />
                  {big}
                </p>
                <p className="mt-1 text-sm text-zinc-300">{small}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Brand emblem instead of a single product: the bull inside gold rings. */}
        <div className="fade-in-scale relative mx-auto hidden aspect-square w-full max-w-lg place-items-center lg:grid" aria-hidden="true">
          <div className="absolute inset-0 rounded-full border border-toro-gold/25" />
          <div className="absolute inset-[9%] rounded-full border border-toro-gold/15" />
          <div className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle,rgba(215,163,93,0.22),transparent_62%)]" />
          <img
            src="/images/toro-pharma-bull-emblem.webp"
            alt=""
            width="720"
            height="690"
            fetchpriority="high"
            className="relative w-[62%]"
          />
        </div>
      </Container>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-black py-24 text-white">
      <Container className="grid gap-10 lg:grid-cols-2">
        <div>
          <SectionLabel>{t.aboutLabel}</SectionLabel>
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">{t.aboutTitle}</h2>
          <p className="mt-6 text-lg leading-8 text-zinc-300">{t.aboutText}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {FEATURES.map(([Icon, title, text]) => (
            <div key={title} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-toro-gold/60 hover:bg-toro-gold/10">
              <Icon className="text-toro-goldLight" size={29} />
              <h3 className="mt-5 text-xl font-black">{title}</h3>
              <p className="mt-3 leading-7 text-zinc-400">{text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ProductCard({ product }) {
  const img = product.images[0];
  return (
    <article className="group overflow-hidden rounded-3xl border border-white/10 bg-black transition hover:-translate-y-1 hover:border-toro-gold/60 hover:shadow-gold">
      <a href={productPath(product)} className="block">
        <div className="overflow-hidden bg-[#0f0f0f]">
          <img
            src={img.small || img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            loading="lazy"
            decoding="async"
            className="aspect-square w-full object-cover transition duration-500 group-hover:scale-[1.04]"
          />
        </div>
        <div className="flex items-center justify-between gap-2 p-4 sm:p-5">
          <h3 className="text-base font-black leading-tight text-white sm:text-xl">
            {product.name} <span className="whitespace-nowrap text-toro-goldLight">{product.strength}</span>
          </h3>
          <ArrowRight className="hidden shrink-0 text-toro-goldLight transition group-hover:translate-x-1 sm:block" size={20} />
        </div>
      </a>
    </article>
  );
}

function ProductGrid({ items }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
      {items.map((p) => (
        <ProductCard key={p.slug} product={p} />
      ))}
    </div>
  );
}

function Products() {
  return (
    <section id="products" className="scroll-mt-24 bg-[#0b0b0b] py-24 text-white">
      <Container>
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <SectionLabel>{t.productsLabel}</SectionLabel>
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">{t.productsTitle}</h2>
          <p className="mt-5 text-lg leading-8 text-zinc-300">{t.productsText}</p>
        </div>
        <ProductGrid items={products} />
      </Container>
    </section>
  );
}

/* ---------- verification ---------- */

const RESULT_VIEW = {
  success: { Icon: CheckCircle2, tone: "border-emerald-500/30 bg-emerald-500/10", ink: "text-emerald-300", title: "Original serial" },
  duplicated: { Icon: AlertTriangle, tone: "border-amber-500/30 bg-amber-500/10", ink: "text-amber-200", title: "Original but already checked" },
  fake: { Icon: XCircle, tone: "border-red-500/30 bg-red-500/10", ink: "text-red-200", title: "Code not found" },
  invalid: { Icon: AlertTriangle, tone: "border-sky-500/30 bg-sky-500/10", ink: "text-sky-200", title: "Invalid code" },
  busy: { Icon: AlertTriangle, tone: "border-sky-500/30 bg-sky-500/10", ink: "text-sky-200", title: "Please try again" },
  error: {
    Icon: AlertTriangle,
    tone: "border-sky-500/30 bg-sky-500/10",
    ink: "text-sky-200",
    title: "Check unavailable",
    fallback: "We couldn't reach the verification service. Please try again in a few minutes, or tell us through the contact form."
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
    <section id="verify" className="relative scroll-mt-24 overflow-hidden bg-black py-24 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(183,122,50,0.22),transparent_42%)]" />
      <Container className="relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <SectionLabel>{t.verifyLabel}</SectionLabel>
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">{t.verifyTitle}</h2>
          <p className="mt-6 text-lg leading-8 text-zinc-300">{t.verifyText}</p>
          <div className="mt-8 rounded-3xl border border-toro-gold/30 bg-toro-gold/10 p-5">
            <div className="flex gap-3">
              <FileText className="mt-1 shrink-0 text-toro-goldLight" size={22} />
              <p className="leading-7 text-zinc-300">{t.verifyNote}</p>
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-3 shadow-2xl shadow-black/30 backdrop-blur sm:p-4">
          <div className="rounded-[1.5rem] border border-toro-gold/30 bg-black p-6 sm:p-8">
            <form onSubmit={submit}>
              <label htmlFor="serial" className="text-base font-bold text-toro-goldLight">
                Enter verification code
              </label>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={20} />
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
                    placeholder="6-character code from the box"
                    className="w-full rounded-2xl border border-white/10 bg-white/5 py-4 pl-12 pr-4 text-lg tracking-widest text-white outline-none transition placeholder:text-base placeholder:tracking-normal placeholder:text-zinc-500 focus:border-toro-goldLight"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-toro-gold px-6 py-4 font-black text-black transition hover:bg-toro-goldLight disabled:opacity-60"
                >
                  {loading && <Loader2 className="animate-spin" size={18} />}
                  {loading ? "Checking" : "Verify"}
                </button>
              </div>
            </form>

            <div aria-live="polite" className={cx("mt-6 rounded-3xl border p-6", view ? view.tone : "border-white/10 bg-white/[0.03]")}>
              {view ? (
                <div className="flex items-start gap-4">
                  <view.Icon className={cx("shrink-0", view.ink)} size={32} />
                  <div>
                    <h3 className={cx("text-2xl font-black", view.ink)}>{view.title}</h3>
                    <p className="mt-2 text-zinc-300">{result.message_en || view.fallback}</p>
                    {result.scanned_at && (
                      <div className="mt-6 grid gap-3 sm:grid-cols-2">
                        {[
                          ["First checked", result.scanned_at],
                          ["Times checked", String(result.checks || 1)]
                        ].map(([label, value]) => (
                          <div key={label} className="rounded-2xl border border-white/10 bg-black/40 p-4">
                            <p className="text-sm text-zinc-400">{label}</p>
                            <p className="mt-1 font-bold text-white">{value}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-4">
                  <ShieldCheck className="shrink-0 text-toro-goldLight" size={30} />
                  <div>
                    <h3 className="text-xl font-black">Waiting for code</h3>
                    <p className="mt-2 text-zinc-400">Enter the code printed on your TORO box to see the verification result.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ---------- FAQ ---------- */

function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 bg-black py-24 text-white">
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">Questions about TORO products</h2>
        </div>
        <div className="space-y-3">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition open:border-toro-gold/50 open:bg-toro-gold/5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
                {q}
                <ChevronDown className="shrink-0 text-toro-goldLight transition group-open:rotate-180" size={22} />
              </summary>
              <p className="mt-4 leading-7 text-zinc-300">{a}</p>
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

  const field =
    "w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-white outline-none placeholder:text-zinc-500 focus:border-toro-goldLight";
  return (
    <section id="contact" className="scroll-mt-24 bg-[#0b0b0b] py-24 text-white">
      <Container>
        <div className="grid gap-10 rounded-[2rem] border border-toro-gold/30 bg-gradient-to-br from-[#151515] to-black p-6 sm:p-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionLabel>{t.contactLabel}</SectionLabel>
            <h2 className="text-4xl font-black tracking-tight">{t.contactTitle}</h2>
            <p className="mt-5 leading-8 text-zinc-300">{t.contactText}</p>
          </div>

          {state === "sent" ? (
            <div className="flex flex-col items-start justify-center rounded-3xl border border-emerald-500/30 bg-emerald-500/10 p-8" aria-live="polite">
              <CheckCircle2 className="text-emerald-300" size={36} />
              <h3 className="mt-4 text-2xl font-black text-emerald-200">Message sent</h3>
              <p className="mt-2 text-zinc-300">Thank you. Our team will reply using the contact details you left.</p>
              <button onClick={() => setState("idle")} className="mt-6 font-bold text-toro-goldLight hover:underline">
                Send another message
              </button>
            </div>
          ) : (
            <form className="grid gap-4" onSubmit={submit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-zinc-300">Name</label>
                  <input id="contact-name" name="name" required maxLength={100} className={field} />
                </div>
                <div>
                  <label htmlFor="contact-reply" className="mb-2 block text-sm font-semibold text-zinc-300">Email or phone for our reply</label>
                  <input id="contact-reply" name="reply" required maxLength={120} className={field} />
                </div>
              </div>
              <div>
                <label htmlFor="contact-subject" className="mb-2 block text-sm font-semibold text-zinc-300">Subject</label>
                <input id="contact-subject" name="subject" maxLength={150} className={field} />
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-zinc-300">Message</label>
                <textarea id="contact-message" name="message" required maxLength={3000} rows={5} className={field} />
              </div>
              <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
              {state === "error" && (
                <p className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-200" aria-live="polite">
                  Your message could not be sent. Please try again in a few minutes.
                </p>
              )}
              <button
                type="submit"
                disabled={state === "sending"}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-toro-gold px-7 py-4 font-black text-black transition hover:bg-toro-goldLight disabled:opacity-60"
              >
                {state === "sending" ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
                {state === "sending" ? "Sending" : "Send message"}
              </button>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
      <Verify />
      <Products />
      <About />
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
      <section className="noise relative isolate overflow-hidden bg-toro-black pb-20 pt-28 text-white">
        <div className="absolute left-1/4 top-20 -z-10 h-[34rem] w-[34rem] rounded-full bg-toro-gold/15 blur-3xl" />
        <Container>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-zinc-400">
            <a href="/" className="hover:text-toro-goldLight">Home</a>
            <ChevronRight size={14} />
            <a href="/#products" className="hover:text-toro-goldLight">Products</a>
            <ChevronRight size={14} />
            <span className="text-zinc-200">TORO {productTitle(product)}</span>
          </nav>

          <div className="mt-8 grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="fade-in-scale">
              <div className="relative rounded-[2rem] border border-toro-gold/40 bg-gradient-to-b from-zinc-950 to-black p-5 shadow-2xl shadow-toro-gold/10">
                <div className="absolute -inset-1 -z-10 rounded-[2.2rem] bg-gradient-to-b from-toro-goldLight/25 via-transparent to-toro-gold/20 blur-xl" />
                <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-black">
                  <img src={img.src} alt={img.alt} width={img.width} height={img.height} fetchpriority="high" className="w-full" />
                </div>
              </div>
              {product.images.length > 1 && (
                <div className="mt-4 flex gap-3">
                  {product.images.map((im, i) => (
                    <button
                      key={im.src}
                      onClick={() => setActive(i)}
                      aria-label={`Show photo ${i + 1}`}
                      className={cx("h-20 w-20 overflow-hidden rounded-2xl border-2 transition", i === active ? "border-toro-gold" : "border-white/10 hover:border-toro-gold/50")}
                    >
                      <img src={im.small || im.src} alt="" loading="lazy" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="fade-up">
              <SectionLabel>{product.line}</SectionLabel>
              <h1 className="text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl">
                TORO {product.name} <span className="gold-text whitespace-nowrap">{product.strength}</span>
              </h1>
              <div className="mt-7 space-y-4 text-lg leading-8 text-zinc-300">
                {product.description.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
              <dl className="mt-8 grid gap-3 sm:grid-cols-2">
                {product.details.map(([k, v]) => (
                  <div key={k} className="rounded-3xl border border-white/10 bg-white/[0.04] p-4">
                    <dt className="text-sm text-zinc-400">{k}</dt>
                    <dd className="mt-1 font-bold text-white">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a href="/#verify" className="inline-flex items-center justify-center gap-2 rounded-full bg-toro-gold px-7 py-4 font-black text-black transition hover:bg-toro-goldLight">
                  <ShieldCheck size={18} /> Verify this box
                </a>
                <a href="/#contact" className="inline-flex items-center justify-center gap-2 rounded-full border border-toro-gold/50 bg-white/5 px-7 py-4 font-bold text-white transition hover:bg-white/10">
                  <Send size={18} /> Ask a question
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {others.length > 0 && (
        <section className="bg-[#0b0b0b] py-24 text-white">
          <Container>
            <SectionLabel>More products</SectionLabel>
            <h2 className="mb-10 text-4xl font-black tracking-tight">More from TORO Pharma</h2>
            <ProductGrid items={others} />
          </Container>
        </section>
      )}
    </>
  );
}

function NotFound() {
  return (
    <section className="noise relative isolate flex min-h-[70vh] items-center bg-toro-black pt-24 text-center text-white">
      <Container>
        <h1 className="text-5xl font-black tracking-tight sm:text-6xl">
          Page <span className="gold-text">not found</span>
        </h1>
        <a href="/" className="mt-8 inline-flex items-center gap-2 rounded-full bg-toro-gold px-7 py-4 font-black text-black hover:bg-toro-goldLight">
          <ArrowLeft size={18} /> Back to TORO Pharma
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
    <div className="min-h-screen bg-black font-sans">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10000] focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-black">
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
