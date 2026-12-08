import { useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  BadgeCheck,
  ChevronDown,
  FlaskConical,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  FileText,
  Fingerprint,
  LockKeyhole,
  Mail,
  Menu,
  MessageCircle,
  PackageCheck,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  X,
  XCircle
} from "lucide-react";
import { FAQ, SITE, whatsappUrl } from "./data/site.js";
import { findProduct, productPath, productTitle, products } from "./data/products.js";

// Google Apps Script web app that checks serials (see google-apps-script/). Can be overridden in .env.
const VERIFY_URL = import.meta.env.VITE_VERIFY_URL || SITE.verifyUrl;

const t = {
  heroLabel: "We're Here When You Need Us",
  heroTitleA: "Black, gold, and built around",
  heroTitleB: "authenticity",
  heroText:
    "In a world of empty promises, we deliver what matters: pharmaceutical-grade excellence with uncompromising integrity. Every product tells the truth. Every batch proves it.",
  stats: [
    ["Tested", "Third-party tested"],
    ["Certified", "Tested in compliance with GMP"],
    ["Original", "Authenticity guaranteed"]
  ],
  aboutLabel: "Who we are",
  aboutTitle: "Forged in black. Defined in gold. Built on authenticity.",
  aboutText:
    "We are a brand built for those who refuse to compromise. Born from the gap between what the market promises and what it actually delivers. Every product we make carries the black standard of pharmaceutical-grade quality and the gold seal of verified authenticity. We don't ask for your trust. We give you the tools to earn it yourself. No fluff. No fakes. Just the real thing.",
  productsLabel: "Products",
  productsTitle: "The TORO Pharma range",
  productsText: "Every TORO product ships in a sealed black and gold box with its own 6-character serial. Open a product to see its packaging and details.",
  verifyLabel: "Authenticity check",
  verifyTitle: "Check a 6-character serial number before trusting the package.",
  verifyText:
    "It's just 6 characters, but they hold the weight of everything we stand for. Every genuine TORO Pharma product carries a unique serial number that connects directly to our batch records. Type it in. Get instant confirmation. If it's real, you'll know in seconds. If it's not, you'll know in seconds too.",
  verifyNote: "If the numbers don't match, neither does our name.",
  contactLabel: "Contact",
  contactTitle: "Talk to TORO support",
  contactText: "Official support, product verification help and business inquiries. Your message opens in WhatsApp, ready to send."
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

function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    ["Home", "/#home"],
    ["About", "/#about"],
    ["Products", "/#products"],
    ["Verify", "/#verify"],
    ["Contact", "/#contact"]
  ];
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
          {links.map(([label, href]) => (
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
            {links.map(([label, href]) => (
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
      <Container className="flex flex-col gap-4 text-sm text-zinc-500 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} TORO Pharma. All rights reserved.</p>
        <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
          {products.map((p) => (
            <a key={p.slug} href={productPath(p)} className="hover:text-toro-goldLight">
              TORO {productTitle(p)}
            </a>
          ))}
          <a href="/#verify" className="hover:text-toro-goldLight">Verify a product</a>
        </nav>
      </Container>
    </footer>
  );
}

function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact us on WhatsApp"
      className="fixed bottom-6 left-6 z-[9999] flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl shadow-black/40 transition duration-300 hover:scale-110 hover:bg-[#1ebe5d]"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="h-9 w-9 fill-current" aria-hidden="true">
        <path d="M16.04 3C9.42 3 4.03 8.38 4.03 15c0 2.12.56 4.18 1.62 6L4 29l8.2-1.58A11.9 11.9 0 0 0 16.04 27C22.66 27 28 21.62 28 15S22.66 3 16.04 3Zm0 21.8c-1.8 0-3.56-.48-5.1-1.38l-.36-.21-4.86.94.97-4.74-.24-.38A9.7 9.7 0 0 1 6.24 15c0-5.4 4.4-9.8 9.8-9.8s9.76 4.4 9.76 9.8-4.36 9.8-9.76 9.8Zm5.38-7.33c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.95 1.16-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.46-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.03-1.05 2.51s1.08 2.91 1.23 3.11c.15.2 2.13 3.25 5.16 4.56.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
      </svg>
    </a>
  );
}

/* ---------- home page ---------- */

function Hero() {
  const hero = products[0]?.images[1] || products[0]?.images[0];
  return (
    <section id="home" className="noise relative isolate min-h-screen overflow-hidden bg-toro-black pt-24 text-white">
      <div className="absolute left-1/2 top-20 -z-10 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-toro-gold/20 blur-3xl" />
      <div className="absolute -right-40 bottom-8 -z-10 h-[28rem] w-[28rem] rounded-full bg-toro-gold/10 blur-3xl" />
      <Container className="grid min-h-[calc(100vh-6rem)] items-center gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="fade-up">
          <h1>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-toro-gold/40 bg-toro-gold/10 px-4 py-2 text-sm font-semibold tracking-normal text-toro-goldLight">
              <span className="h-2 w-2 rounded-full bg-toro-goldLight shadow-[0_0_22px_rgba(215,163,93,0.9)]" />
              TORO Pharma · {t.heroLabel}
            </span>
            <span className="block max-w-4xl text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              {t.heroTitleA} <span className="gold-text">{t.heroTitleB}</span>.
            </span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-300">{t.heroText}</p>
          <p lang="ar" dir="rtl" className="mt-3 max-w-2xl text-right text-base leading-8 text-zinc-400 sm:text-left">
            تورو فارما: منتجات أصلية بجودة دوائية، وعلى كل علبة كود تحقق من 6 محارف.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href="#products" className="inline-flex items-center justify-center gap-2 rounded-full bg-toro-gold px-7 py-4 font-black text-black transition hover:bg-toro-goldLight">
              Explore products <ArrowRight size={18} />
            </a>
            <a href="#verify" className="inline-flex items-center justify-center gap-2 rounded-full border border-toro-gold/50 bg-white/5 px-7 py-4 font-bold text-white transition hover:bg-white/10">
              <ShieldCheck size={18} /> Check authenticity
            </a>
          </div>
          <div className="mt-10 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
            {t.stats.map(([big, small], i) => {
              const Icon = [FlaskConical, BadgeCheck, ShieldCheck][i];
              return (
              <div key={big} className="rounded-3xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur transition hover:border-toro-gold/50">
                <p className="flex items-center gap-2 text-2xl font-black text-toro-goldLight"><Icon size={22} strokeWidth={2.4} />{big}</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-zinc-400">{small}</p>
              </div>
              );
            })}
          </div>
        </div>

        {hero && (
          <div className="fade-in-scale mx-auto w-full max-w-lg">
            <div className="relative rounded-[2rem] border border-toro-gold/40 bg-gradient-to-b from-zinc-950 to-black p-5 shadow-2xl shadow-toro-gold/10">
              <div className="absolute -inset-1 -z-10 rounded-[2.2rem] bg-gradient-to-b from-toro-goldLight/25 via-transparent to-toro-gold/20 blur-xl" />
              <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-black">
                <img
                  src={hero.src}
                  alt={hero.alt}
                  width={hero.width}
                  height={hero.height}
                  fetchpriority="high"
                  className="h-auto w-full object-cover object-top sm:h-[34rem]"
                />
              </div>
            </div>
          </div>
        )}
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
    <article className="group overflow-hidden rounded-[2rem] border border-white/10 bg-black shadow-xl shadow-black/30 transition hover:-translate-y-1 hover:border-toro-gold/60 hover:shadow-gold">
      <a href={productPath(product)} className="block">
        <div className="relative bg-gradient-to-br from-[#171717] via-black to-toro-gold/20 p-6">
          <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_28%_20%,rgba(215,163,93,0.55),transparent_24%),radial-gradient(circle_at_72%_74%,rgba(183,122,50,0.55),transparent_24%)]" />
          <div className="relative overflow-hidden rounded-3xl border border-toro-gold/30 bg-black">
            <img
              src={img.small || img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              loading="lazy"
              decoding="async"
              className="aspect-square w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 text-xs font-bold uppercase tracking-widest text-toro-goldLight backdrop-blur">
              {product.form}
            </span>
            <Sparkles className="absolute right-4 top-4 text-toro-goldLight" />
          </div>
        </div>
        <div className="p-7">
          <h3 className="text-2xl font-black text-white">
            TORO {product.name} <span className="whitespace-nowrap text-toro-goldLight">{product.strength}</span>
          </h3>
          <p className="mt-4 leading-7 text-zinc-400">{product.summary}</p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {["Batch coded", "Serial check"].map((spec) => (
                <span key={spec} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-300">
                  {spec}
                </span>
              ))}
            </div>
            <span className="inline-flex items-center gap-1 text-sm font-bold text-toro-goldLight">
              Details <ArrowRight size={16} />
            </span>
          </div>
        </div>
      </a>
    </article>
  );
}

function Products() {
  const single = products.length === 1;
  return (
    <section id="products" className="scroll-mt-24 bg-[#0b0b0b] py-24 text-white">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel>{t.productsLabel}</SectionLabel>
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">{t.productsTitle}</h2>
          <p className="mt-5 text-lg leading-8 text-zinc-300">{t.productsText}</p>
        </div>
        <div className={cx("mt-14 grid gap-6", single ? "mx-auto max-w-md" : "sm:grid-cols-2 lg:grid-cols-3")}>
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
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
  busy: { Icon: AlertTriangle, tone: "border-sky-500/30 bg-sky-500/10", ink: "text-sky-200", title: "Please try again" }
};

function Verify() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState(null);
  const [offline, setOffline] = useState(false);
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const serial = code.replace(/\s+/g, "").toUpperCase();
    setResult(null);
    setOffline(false);
    if (!serial) return;
    if (serial.length !== 6) {
      setResult({ status: "invalid", message_en: "The verification code must be exactly 6 characters." });
      return;
    }
    if (!VERIFY_URL) {
      setOffline(true);
      return;
    }
    setLoading(true);
    try {
      // Plain GET with no custom headers, so the browser makes a simple cross-site request Google accepts.
      const response = await fetch(`${VERIFY_URL}?serial=${encodeURIComponent(serial)}`);
      if (!response.ok) throw new Error("bad status");
      const data = await response.json();
      if (!RESULT_VIEW[data.status]) throw new Error(data.status);
      setResult(data);
    } catch {
      setOffline(true);
    } finally {
      setLoading(false);
    }
  }

  const view = result && RESULT_VIEW[result.status];
  const serial = code.toUpperCase();

  return (
    <section id="verify" className="relative scroll-mt-24 overflow-hidden bg-black py-24 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(183,122,50,0.22),transparent_42%)]" />
      <Container className="relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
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

        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-4 shadow-2xl shadow-black/30 backdrop-blur sm:p-6">
          <div className="rounded-[1.5rem] border border-toro-gold/30 bg-black p-6 sm:p-8">
            <form onSubmit={submit}>
              <label htmlFor="serial" className="text-sm font-bold uppercase tracking-[0.25em] text-toro-goldLight">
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
                      setOffline(false);
                    }}
                    placeholder="6-character code from the box"
                    className="w-full rounded-2xl border border-white/10 bg-white/5 py-4 pl-12 pr-4 text-lg tracking-widest text-white outline-none transition placeholder:text-base placeholder:tracking-normal placeholder:text-zinc-500 focus:border-toro-goldLight"
                  />
                </div>
                <button type="submit" disabled={loading} className="rounded-2xl bg-toro-gold px-6 py-4 font-black text-black transition hover:bg-toro-goldLight disabled:opacity-60">
                  {loading ? "Checking…" : "Verify"}
                </button>
              </div>
            </form>

            <div
              aria-live="polite"
              className={cx("mt-8 rounded-3xl border p-6", view ? view.tone : offline ? "border-toro-gold/30 bg-toro-gold/10" : "border-white/10 bg-white/[0.03]")}
            >
              {view ? (
                <div className="flex items-start gap-4">
                  <view.Icon className={cx("shrink-0", view.ink)} size={32} />
                  <div>
                    <h3 className={cx("text-2xl font-black", view.ink)}>{view.title}</h3>
                    <p className="mt-2 text-zinc-300">{result.message_en}</p>
                    {result.scanned_at && (
                      <div className="mt-6 grid gap-3 sm:grid-cols-2">
                        {[
                          ["First checked", result.scanned_at],
                          ["Times checked", String(result.checks || 1)]
                        ].map(([label, value]) => (
                          <div key={label} className="rounded-2xl border border-white/10 bg-black/40 p-4">
                            <p className="text-xs uppercase tracking-widest text-zinc-500">{label}</p>
                            <p className="mt-1 font-bold text-white">{value}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : offline ? (
                <div className="flex items-start gap-4">
                  <MessageCircle className="shrink-0 text-toro-goldLight" size={30} />
                  <div>
                    <h3 className="text-xl font-black">Verify with our team</h3>
                    <p className="mt-2 text-zinc-300">Online checking is not available right now. Send us the code on WhatsApp and we will confirm it for you.</p>
                    <a
                      href={whatsappUrl(`Please verify this TORO serial: ${serial}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 font-bold text-black"
                    >
                      Send {serial} on WhatsApp
                    </a>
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

/* ---------- contact ---------- */

function Contact() {
  function submit(event) {
    event.preventDefault();
    const f = new FormData(event.currentTarget);
    const text = [`Name: ${f.get("name")}`, `Subject: ${f.get("subject")}`, "", f.get("message")].join("\n");
    window.open(whatsappUrl(text), "_blank", "noopener");
  }
  const field = "rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-white outline-none placeholder:text-zinc-500 focus:border-toro-goldLight";
  return (
    <section id="contact" className="scroll-mt-24 bg-[#0b0b0b] py-24 text-white">
      <Container>
        <div className="grid gap-10 rounded-[2rem] border border-toro-gold/30 bg-gradient-to-br from-[#151515] to-black p-6 sm:p-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionLabel>{t.contactLabel}</SectionLabel>
            <h2 className="text-4xl font-black tracking-tight">{t.contactTitle}</h2>
            <p className="mt-5 leading-8 text-zinc-300">{t.contactText}</p>
            <div className="mt-8 space-y-4">
              <a href={`tel:${SITE.phone}`} className="flex items-center gap-3 text-zinc-300 hover:text-toro-goldLight">
                <Phone className="text-toro-goldLight" size={21} /> {SITE.phoneDisplay}
              </a>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-zinc-300 hover:text-toro-goldLight">
                <MessageCircle className="text-toro-goldLight" size={21} /> WhatsApp support
              </a>
              <p className="flex items-center gap-3 text-zinc-300">
                <Mail className="text-toro-goldLight" size={21} /> Official channels only
              </p>
            </div>
          </div>

          <form className="grid gap-4" onSubmit={submit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <input id="contact-name" name="name" required placeholder="Name" aria-label="Name" className={field} />
              <input id="contact-subject" name="subject" placeholder="Subject" aria-label="Subject" className={field} />
            </div>
            <textarea id="contact-message" name="message" required placeholder="Message" aria-label="Message" rows={6} className={field} />
            <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-toro-gold px-7 py-4 font-black text-black transition hover:bg-toro-goldLight">
              <MessageCircle size={20} /> Send via WhatsApp
            </button>
          </form>
        </div>
      </Container>
    </section>
  );
}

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

function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Products />
      <Verify />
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
              {product.nameAr && (
                <p lang="ar" dir="rtl" className="mt-4 text-right text-2xl font-bold text-zinc-300 sm:text-left">
                  {product.nameAr}
                </p>
              )}
              <div className="mt-7 space-y-4 text-lg leading-8 text-zinc-300">
                {product.description.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
              <dl className="mt-8 grid gap-3 sm:grid-cols-2">
                {product.details.map(([k, v]) => (
                  <div key={k} className="rounded-3xl border border-white/10 bg-white/[0.04] p-4">
                    <dt className="text-xs uppercase tracking-widest text-zinc-500">{k}</dt>
                    <dd className="mt-1 font-bold text-white">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a href="/#verify" className="inline-flex items-center justify-center gap-2 rounded-full bg-toro-gold px-7 py-4 font-black text-black transition hover:bg-toro-goldLight">
                  <ShieldCheck size={18} /> Verify this box
                </a>
                <a
                  href={whatsappUrl(`Hello, I have a question about TORO ${productTitle(product)}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-toro-gold/50 bg-white/5 px-7 py-4 font-bold text-white transition hover:bg-white/10"
                >
                  <MessageCircle size={18} /> Ask on WhatsApp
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
            <h2 className="text-4xl font-black tracking-tight">More from TORO Pharma</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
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
      <WhatsAppFloat />
    </div>
  );
}
