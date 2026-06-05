"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/* -------------------------------------------------------------------------- */
/*  Scroll-reveal primitive — fade-up on enter (no external deps)             */
/* -------------------------------------------------------------------------- */

function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: keyof JSX.IntrinsicElements;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShown(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const Component = Tag as "div";

  return (
    <Component
      ref={ref as React.Ref<HTMLDivElement>}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        shown
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </Component>
  );
}

/* -------------------------------------------------------------------------- */
/*  Inline icons (stroke = currentColor so they inherit gold/cream)           */
/* -------------------------------------------------------------------------- */

const Icon = {
  contract: (props: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path d="M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3" strokeLinecap="round" />
      <path d="M7 8h6M7 12h6M7 16h4" strokeLinecap="round" />
      <path d="m16.5 3.5 4 4L14 14l-4 1 1-4 5.5-7.5Z" strokeLinejoin="round" />
    </svg>
  ),
  invoice: (props: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path d="M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z" strokeLinejoin="round" />
      <path d="M14 2v5h5" strokeLinejoin="round" />
      <path d="M12 10v7M9.5 11.5h3.25a1.25 1.25 0 0 1 0 2.5h-2.5a1.25 1.25 0 0 0 0 2.5H14" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  proposal: (props: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path d="M4 4a2 2 0 0 1 2-2h8l6 6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" strokeLinejoin="round" />
      <path d="M14 2v6h6" strokeLinejoin="round" />
      <path d="m9 14 1.8 1.8L15 11.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  spark: (props: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" strokeLinecap="round" />
    </svg>
  ),
  check: (props: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="m5 12.5 4.5 4.5L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  whatsapp: (props: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.06c-.25.69-1.45 1.32-1.99 1.36-.51.04-.99.22-3.36-.7-2.84-1.12-4.64-4.02-4.78-4.21-.14-.19-1.15-1.53-1.15-2.91 0-1.39.73-2.07.99-2.35.25-.28.55-.35.73-.35.18 0 .37 0 .53.01.17.01.4-.06.62.48.25.6.82 2.07.89 2.22.07.14.12.31.02.5-.09.18-.14.3-.28.46-.14.16-.29.36-.42.48-.14.14-.28.29-.12.56.16.28.71 1.17 1.53 1.9 1.05.94 1.94 1.23 2.21 1.37.28.14.44.12.6-.07.16-.18.69-.8.87-1.08.18-.28.37-.23.62-.14.25.09 1.6.76 1.87.9.28.14.46.21.53.32.07.12.07.65-.18 1.34Z" />
    </svg>
  ),
  arrow: (props: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  instagram: (props: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  x: (props: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.9 2H22l-7.6 8.7L23 22h-6.8l-5.3-7-6.1 7H1.7l8.1-9.3L1 2h7l4.8 6.3L18.9 2Zm-2.4 18h1.9L7.6 4H5.6l10.9 16Z" />
    </svg>
  ),
  linkedin: (props: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6 0h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95C20.5 8.75 22 11 22 14.3V21h-4v-5.9c0-1.4-.03-3.2-1.95-3.2-1.96 0-2.25 1.53-2.25 3.1V21H9.8L9 9Z" />
    </svg>
  ),
};

/* -------------------------------------------------------------------------- */
/*  Shared atoms                                                              */
/* -------------------------------------------------------------------------- */

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-gold">
      <span className="h-px w-6 bg-gold/60" />
      {children}
    </span>
  );
}

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "For Creatives", href: "#creatives" },
  { label: "Contact", href: "#contact" },
];

/* -------------------------------------------------------------------------- */
/*  Early-access email capture                                                 */
/* -------------------------------------------------------------------------- */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type SubmitState = "idle" | "loading" | "success" | "error";

function EmailForm({
  source,
  autoFocus = false,
}: {
  source: string;
  autoFocus?: boolean;
}) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<SubmitState>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const value = email.trim();
    if (!EMAIL_RE.test(value)) {
      setState("error");
      setError("Please enter a valid email address.");
      return;
    }
    setState("loading");
    setError("");
    try {
      const res = await fetch("/api/early-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value, source }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }
      setState("success");
    } catch (err) {
      setState("error");
      setError(
        err instanceof Error ? err.message : "Something went wrong. Please try again.",
      );
    }
  }

  if (state === "success") {
    return (
      <div className="flex items-start gap-3 rounded-2xl border border-gold/30 bg-gold/[0.06] p-5">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
          <Icon.check className="h-5 w-5" />
        </span>
        <div>
          <p className="font-display text-lg text-cream">You&apos;re on the list! 🎶</p>
          <p className="mt-1 text-sm text-cream/60">
            We&apos;ll email you the moment Manaja opens early access.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={`email-${source}`} className="sr-only">
          Email address
        </label>
        <input
          id={`email-${source}`}
          type="email"
          inputMode="email"
          autoComplete="email"
          autoFocus={autoFocus}
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state === "error") setState("idle");
          }}
          placeholder="you@example.com"
          aria-invalid={state === "error"}
          className="w-full flex-1 rounded-full border border-white/15 bg-bg/70 px-5 py-3.5 text-base text-cream placeholder:text-cream/35 outline-none transition-colors focus:border-gold/60"
        />
        <button
          type="submit"
          disabled={state === "loading"}
          className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-base font-semibold text-bg transition-all duration-300 hover:bg-gold-soft hover:shadow-[0_12px_40px_-8px_rgba(201,151,42,0.55)] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {state === "loading" ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-bg/40 border-t-bg" />
              Joining…
            </>
          ) : (
            <>
              Get Early Access
              <Icon.arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </>
          )}
        </button>
      </div>
      {state === "error" ? (
        <p className="mt-2.5 pl-1 text-sm text-red-400/90">{error}</p>
      ) : (
        <p className="mt-2.5 pl-1 text-sm text-cream/40">
          Your first document is free. No card required. No spam.
        </p>
      )}
    </form>
  );
}

function EarlyAccessModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="early-access-title"
    >
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-[fade-up_0.2s_ease-out]"
        onClick={onClose}
      />
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-gold/20 bg-gradient-to-br from-[#15130f] via-surface to-bg p-7 shadow-2xl sm:p-9">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold-deep via-gold to-gold-soft" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-cream/60 transition-colors hover:border-white/25 hover:text-cream"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
          </svg>
        </button>

        <Eyebrow>Early access</Eyebrow>
        <h2
          id="early-access-title"
          className="mt-4 font-display text-3xl leading-tight text-cream sm:text-4xl"
        >
          Be first in line.
        </h2>
        <p className="mt-3 text-cream/60">
          Drop your email and we&apos;ll let you know the moment Manaja opens up.
          Join African creatives already winning better deals.
        </p>
        <div className="mt-6">
          <EmailForm source="modal" autoFocus />
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                       */
/* -------------------------------------------------------------------------- */

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = () => {
    setMenuOpen(false);
    setModalOpen(true);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-bg text-cream">
      <EarlyAccessModal open={modalOpen} onClose={() => setModalOpen(false)} />
      {/* ===================================================================== */}
      {/*  NAVBAR                                                                */}
      {/* ===================================================================== */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/5 bg-bg/80 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-20">
          <a href="#top" className="group flex items-center gap-2" aria-label="Manaja.AI home">
            <span className="font-display text-2xl tracking-tight text-cream">
              Manaja<span className="text-gold">.AI</span>
            </span>
          </a>

          <div className="hidden items-center gap-9 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-sm font-medium text-cream/70 transition-colors hover:text-cream after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={openModal}
              className="hidden rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-bg shadow-[0_0_0_0_rgba(201,151,42,0)] transition-all duration-300 hover:bg-gold-soft hover:shadow-[0_8px_30px_-6px_rgba(201,151,42,0.5)] sm:inline-flex"
            >
              Get Early Access
            </button>
            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-cream md:hidden"
            >
              <div className="flex flex-col gap-1.5">
                <span className={`h-0.5 w-5 bg-current transition-all ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
                <span className={`h-0.5 w-5 bg-current transition-all ${menuOpen ? "opacity-0" : ""}`} />
                <span className={`h-0.5 w-5 bg-current transition-all ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
              </div>
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <div
          className={`overflow-hidden border-t border-white/5 bg-bg/95 backdrop-blur-xl transition-all duration-300 md:hidden ${
            menuOpen ? "max-h-80" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-1 px-5 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-cream/80 transition-colors hover:bg-white/5 hover:text-cream"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={openModal}
              className="mt-2 rounded-full bg-gold px-5 py-3 text-center text-sm font-semibold text-bg"
            >
              Get Early Access
            </button>
          </div>
        </div>
      </header>

      {/* ===================================================================== */}
      {/*  HERO                                                                  */}
      {/* ===================================================================== */}
      <section id="top" className="relative isolate overflow-hidden">
        {/* Atmospheric background */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-[-10%] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,151,42,0.18),transparent_65%)] blur-2xl" />
          <div className="absolute bottom-[-20%] right-[-10%] h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(201,151,42,0.08),transparent_70%)] blur-3xl" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#0A0A0A_0%,#0c0b09_50%,#0A0A0A_100%)]" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-32 lg:pt-44">
          {/* Left — copy */}
          <div className="max-w-2xl">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-gold">
                <span className="h-1.5 w-1.5 animate-glow-pulse rounded-full bg-gold" />
                Built for African creatives · Accra · Kumasi
              </span>
            </Reveal>

            <Reveal delay={80} as="h1">
              <span className="mt-6 block font-display text-[2.6rem] leading-[1.05] tracking-tight text-cream sm:text-6xl lg:text-[4.2rem]">
                You handle the talent.{" "}
                <span className="text-gold">Manaja</span> handles the business.
              </span>
            </Reveal>

            <Reveal delay={160} as="p">
              <span className="mt-6 block max-w-xl text-lg leading-relaxed text-cream/65 sm:text-xl">
                Generate professional contracts, invoices, and proposals in
                seconds — built for African creatives. Contracts, proposals,
                pricing, and you&apos;ll look like you have a whole team behind
                you.
              </span>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={openModal}
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-base font-semibold text-bg transition-all duration-300 hover:bg-gold-soft hover:shadow-[0_12px_40px_-8px_rgba(201,151,42,0.55)]"
                >
                  Generate My First Document
                  <Icon.arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
                <a
                  href="#how"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-base font-semibold text-cream transition-all duration-300 hover:border-gold/50 hover:text-gold"
                >
                  See How It Works
                </a>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <div className="mt-9 flex items-center gap-5 text-sm text-cream/45">
                <div className="flex -space-x-2">
                  {["#C9972A", "#7c4a1e", "#3d6b5a", "#5a4b7c"].map((c) => (
                    <span
                      key={c}
                      className="h-7 w-7 rounded-full border-2 border-bg"
                      style={{ background: c }}
                    />
                  ))}
                </div>
                <span>Your first document is free. No card required.</span>
              </div>
            </Reveal>
          </div>

          {/* Right — floating document mock */}
          <Reveal delay={200} className="relative mx-auto w-full max-w-md lg:mx-0">
            <div className="relative animate-float">
              {/* glow */}
              <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-[radial-gradient(ellipse_at_top,rgba(201,151,42,0.28),transparent_70%)] blur-2xl" />

              {/* stacked back card */}
              <div className="absolute -right-4 -top-4 h-full w-full rotate-3 rounded-2xl border border-white/5 bg-surface/60" />

              {/* main document card */}
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#181613] to-[#111010] shadow-2xl">
                <div className="h-1 w-full bg-gradient-to-r from-gold-deep via-gold to-gold-soft" />
                <div className="flex items-center justify-between border-b border-white/5 px-6 py-4">
                  <div>
                    <p className="font-display text-lg text-cream">Performance Contract</p>
                    <p className="text-xs uppercase tracking-[0.2em] text-gold/70">Manaja · Generated</p>
                  </div>
                  <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-400">
                    ● Ready
                  </span>
                </div>

                <div className="space-y-4 px-6 py-6 text-sm">
                  {[
                    { k: "Client", v: "Sika Events Ltd." },
                    { k: "Performer", v: "Kwesi & The Highlife Collective" },
                    { k: "Event", v: "Detty December Live · Accra" },
                    { k: "Amount", v: "GH₵ 18,000.00" },
                    { k: "Payment Terms", v: "50% deposit · balance on event day" },
                    { k: "Date", v: "21 December 2026" },
                  ].map((row) => (
                    <div
                      key={row.k}
                      className="flex items-baseline justify-between gap-4 border-b border-dashed border-white/5 pb-3 last:border-0"
                    >
                      <span className="shrink-0 text-cream/45">{row.k}:</span>
                      <span className="text-right font-medium text-cream/90">{row.v}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-white/5 bg-white/[0.02] px-6 py-4">
                  <div className="flex items-center gap-2 text-xs text-cream/40">
                    <Icon.spark className="h-4 w-4 text-gold" />
                    Drafted in 8 seconds
                  </div>
                  <div className="flex gap-2">
                    <span className="rounded-md border border-white/10 px-2.5 py-1 text-[11px] text-cream/60">PDF</span>
                    <span className="rounded-md border border-white/10 px-2.5 py-1 text-[11px] text-cream/60">DOCX</span>
                  </div>
                </div>
              </div>

              {/* floating signature chip */}
              <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-gold/20 bg-surface px-4 py-3 shadow-xl sm:block">
                <p className="font-display text-xl text-gold">✓ Signed</p>
                <p className="text-[11px] text-cream/50">e-signature ready</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===================================================================== */}
      {/*  PROBLEM → SOLUTION                                                    */}
      {/* ===================================================================== */}
      <section id="problem" className="relative border-t border-white/5 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow>The gap is real</Eyebrow>
            <h2 className="mt-5 font-display text-3xl leading-tight text-cream sm:text-4xl lg:text-5xl">
              Talent gets you booked. <span className="text-gold">Paperwork</span> gets you paid.
            </h2>
          </Reveal>

          <div className="mt-16 grid items-stretch gap-y-12 lg:grid-cols-[1fr_auto_1fr] lg:gap-x-12">
            {/* Problems */}
            <div className="space-y-5">
              <Reveal>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cream/40">
                  Without Manaja
                </p>
              </Reveal>
              {[
                "Lost deals because you had no contract.",
                "Undercharged because you didn't know your worth.",
                "Looked unprofessional because you had no proposal.",
              ].map((p, i) => (
                <Reveal key={p} delay={i * 90}>
                  <div className="flex items-start gap-4 rounded-2xl border border-white/5 bg-surface/40 p-5">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-red-500/20 bg-red-500/5 text-red-400/80">
                      ✕
                    </span>
                    <p className="text-lg font-medium leading-snug text-cream/80">{p}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Gold divider */}
            <div className="relative mx-auto hidden w-px bg-gradient-to-b from-transparent via-gold to-transparent lg:block">
              <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold shadow-[0_0_20px_4px_rgba(201,151,42,0.5)]" />
            </div>

            {/* Solutions */}
            <div className="space-y-5">
              <Reveal>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-gold">
                  With Manaja
                </p>
              </Reveal>
              {[
                {
                  t: "Airtight contracts, every booking.",
                  d: "Lock the deal before you step on stage.",
                },
                {
                  t: "Price with confidence.",
                  d: "A rate calculator that knows your market.",
                },
                {
                  t: "Proposals that close.",
                  d: "Look like a studio with a full back office.",
                },
              ].map((s, i) => (
                <Reveal key={s.t} delay={i * 90}>
                  <div className="flex items-start gap-4 rounded-2xl border border-gold/15 bg-gradient-to-br from-gold/[0.07] to-transparent p-5">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/10 font-display text-gold">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-lg font-semibold leading-snug text-cream">{s.t}</p>
                      <p className="mt-1 text-sm text-cream/55">{s.d}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/*  HOW IT WORKS                                                          */}
      {/* ===================================================================== */}
      <section id="how" className="relative border-t border-white/5 bg-surface/20 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <Eyebrow>How it works</Eyebrow>
            <h2 className="mt-5 font-display text-3xl leading-tight text-cream sm:text-4xl lg:text-5xl">
              From WhatsApp message to signed document — in three steps.
            </h2>
          </Reveal>

          <div className="relative mt-16 grid gap-10 md:grid-cols-3 md:gap-6">
            {/* connecting line */}
            <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-gold/0 via-gold/40 to-gold/0 md:block" />

            {[
              {
                n: "01",
                t: "Describe your deal",
                d: "Type a quick prompt or drop a WhatsApp screenshot of the conversation.",
                tag: "Prompt · Screenshot",
              },
              {
                n: "02",
                t: "Manaja generates it",
                d: "Your document is drafted, formatted, and ready in under 10 seconds.",
                tag: "Under 10 seconds",
              },
              {
                n: "03",
                t: "Edit, download, send",
                d: "Tweak the details, export as PDF or DOCX, and send it straight to your client.",
                tag: "PDF · DOCX",
              },
            ].map((step, i) => (
              <Reveal key={step.n} delay={i * 110} className="relative">
                <div className="group relative h-full rounded-2xl border border-white/5 bg-bg/60 p-7 transition-colors hover:border-gold/25">
                  <div className="flex items-center gap-4">
                    <span className="font-display text-5xl text-gold">{step.n}</span>
                    {i === 0 && <Icon.whatsapp className="h-6 w-6 text-emerald-400/70" />}
                    {i === 1 && <Icon.spark className="h-6 w-6 text-gold/70" />}
                    {i === 2 && <Icon.arrow className="h-6 w-6 text-cream/40" />}
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-cream">{step.t}</h3>
                  <p className="mt-2 text-cream/55">{step.d}</p>
                  <span className="mt-5 inline-block rounded-full border border-white/10 px-3 py-1 text-xs font-medium text-cream/50">
                    {step.tag}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/*  DOCUMENT TYPES                                                        */}
      {/* ===================================================================== */}
      <section id="features" className="relative border-t border-white/5 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow>The toolkit</Eyebrow>
            <h2 className="mt-5 font-display text-3xl leading-tight text-cream sm:text-4xl lg:text-5xl">
              Every document you need.{" "}
              <span className="text-gold">Generated instantly.</span>
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Icon.contract,
                title: "Contracts",
                desc: "Protect every booking with terms that hold up.",
                bullets: [
                  "Performance & booking agreements",
                  "Payment terms & cancellation clauses",
                  "E-signature ready for both parties",
                ],
                templates: "Performance · Recording · Collaboration · NDA",
              },
              {
                icon: Icon.invoice,
                title: "Invoices",
                desc: "Get paid faster, look the part doing it.",
                bullets: [
                  "Itemised fees & deposits",
                  "Mobile Money & bank details built in",
                  "Auto totals, tax, and due dates",
                ],
                templates: "Deposit · Final · Recurring · Receipt",
              },
              {
                icon: Icon.proposal,
                title: "Proposals",
                desc: "Pitch like a studio, win the brief.",
                bullets: [
                  "Branded cover & scope of work",
                  "Tiered pricing your client can choose from",
                  "Timelines and deliverables, clearly laid out",
                ],
                templates: "Event · Campaign · Retainer · Pitch deck",
              },
            ].map((card, i) => {
              const CardIcon = card.icon;
              return (
                <Reveal key={card.title} delay={i * 110}>
                  <article className="group relative h-full overflow-hidden rounded-2xl border border-white/8 bg-surface/60 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/30 hover:shadow-[0_24px_60px_-24px_rgba(201,151,42,0.35)]">
                    <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-gold-deep via-gold to-gold-soft" />
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold/20 bg-gold/5 text-gold">
                      <CardIcon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 font-display text-2xl text-cream">{card.title}</h3>
                    <p className="mt-1.5 text-sm text-cream/55">{card.desc}</p>
                    <ul className="mt-5 space-y-2.5">
                      {card.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm text-cream/75">
                          <Icon.check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                          {b}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 border-t border-white/5 pt-4">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-cream/35">Templates</p>
                      <p className="mt-1 text-xs text-cream/55">{card.templates}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/*  PRICING                                                               */}
      {/* ===================================================================== */}
      <section id="pricing" className="relative border-t border-white/5 bg-surface/20 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow>Pricing</Eyebrow>
            <h2 className="mt-5 font-display text-3xl leading-tight text-cream sm:text-4xl lg:text-5xl">
              Start free. <span className="text-gold">Grow with Manaja.</span>
            </h2>
            <p className="mt-4 text-cream/55">
              Pay with Mobile Money or Card via Paystack. Cancel anytime.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-6 lg:grid-cols-4">
            {[
              {
                name: "Free",
                price: "GH₵0",
                cadence: "forever",
                tagline: "Test the waters.",
                features: ["3 documents total", "Watermarked PDF export", "Core contract & invoice templates"],
                highlight: false,
              },
              {
                name: "Starter",
                price: "GH₵49",
                cadence: "/mo",
                tagline: "For the working freelancer.",
                features: [
                  "15 documents / month",
                  "No watermark · DOCX export",
                  "Deal Tracker",
                  "Rate Calculator",
                ],
                highlight: false,
              },
              {
                name: "Pro",
                price: "GH₵129",
                cadence: "/mo",
                tagline: "For the serious creative.",
                features: [
                  "Unlimited documents",
                  "All pillars unlocked",
                  "Voice input",
                  "AI Diagnosis",
                  "1 expert session / month",
                ],
                highlight: true,
              },
              {
                name: "Team",
                price: "GH₵299",
                cadence: "/mo",
                tagline: "For agencies & collectives.",
                features: [
                  "5 seats included",
                  "Shared template library",
                  "White-label export",
                  "Everything in Pro",
                ],
                highlight: false,
              },
            ].map((tier, i) => (
              <Reveal key={tier.name} delay={i * 90} className="h-full">
                <div
                  className={`relative flex h-full flex-col rounded-2xl border p-7 transition-all duration-300 ${
                    tier.highlight
                      ? "border-gold/50 bg-gradient-to-b from-gold/[0.08] to-surface/60 shadow-[0_30px_80px_-30px_rgba(201,151,42,0.5)] lg:-translate-y-3"
                      : "border-white/8 bg-bg/60 hover:border-white/15"
                  }`}
                >
                  {tier.highlight && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-4 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-bg">
                      Most Popular
                    </span>
                  )}
                  <h3 className="font-display text-2xl text-cream">{tier.name}</h3>
                  <p className="mt-1 text-sm text-cream/50">{tier.tagline}</p>
                  <div className="mt-5 flex items-baseline gap-1">
                    <span className="font-display text-4xl text-cream">{tier.price}</span>
                    <span className="text-sm text-cream/45">{tier.cadence}</span>
                  </div>
                  <ul className="mt-6 flex-1 space-y-3">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-cream/75">
                        <Icon.check className={`mt-0.5 h-4 w-4 shrink-0 ${tier.highlight ? "text-gold" : "text-gold/70"}`} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={openModal}
                    className={`mt-7 inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300 ${
                      tier.highlight
                        ? "bg-gold text-bg hover:bg-gold-soft hover:shadow-[0_10px_30px_-8px_rgba(201,151,42,0.6)]"
                        : "border border-white/15 text-cream hover:border-gold/50 hover:text-gold"
                    }`}
                  >
                    Get Started
                  </button>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 text-center">
            <p className="text-sm text-cream/40">
              All paid plans billed in Ghana Cedi · Secured by Paystack · Mobile Money &amp; Card accepted
            </p>
          </Reveal>
        </div>
      </section>

      {/* ===================================================================== */}
      {/*  TRUST / SOCIAL PROOF                                                  */}
      {/* ===================================================================== */}
      <section id="creatives" className="relative border-t border-white/5 py-20">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
          <Reveal>
            <p className="font-display text-2xl text-cream sm:text-3xl">
              Built for creatives in{" "}
              <span className="text-gold">Ghana, Nigeria, Senegal,</span> and beyond.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {[
                "🎵 Musicians",
                "📷 Photographers",
                "🎬 Videographers",
                "🎙️ Live Bands",
                "📱 Content Creators",
              ].map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-white/10 bg-surface/60 px-5 py-2.5 text-sm font-medium text-cream/80 transition-colors hover:border-gold/40 hover:text-cream"
                >
                  {badge}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===================================================================== */}
      {/*  CONTACT — early-access email capture                                  */}
      {/* ===================================================================== */}
      <section id="contact" className="relative border-t border-white/5 bg-surface/20 py-24 lg:py-32">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-gold/20 bg-gradient-to-br from-[#15130f] via-surface to-bg p-8 sm:p-12 lg:p-14">
              <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(201,151,42,0.16),transparent_70%)] blur-2xl" />
              <div className="relative mx-auto max-w-2xl text-center">
                <Eyebrow>Get early access</Eyebrow>
                <h2 className="mt-5 font-display text-3xl leading-tight text-cream sm:text-4xl lg:text-5xl">
                  Be first to put Manaja{" "}
                  <span className="text-gold">behind your business.</span>
                </h2>
                <p className="mx-auto mt-5 max-w-md text-lg text-cream/60">
                  Leave your email and we&apos;ll reach out the moment early
                  access opens. No card. No spam — just the invite.
                </p>

                <div className="mx-auto mt-8 max-w-xl text-left">
                  <EmailForm source="contact-section" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===================================================================== */}
      {/*  FINAL CTA                                                             */}
      {/* ===================================================================== */}
      <section id="cta" className="relative isolate overflow-hidden border-t border-white/5">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-1/2 h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,151,42,0.16),transparent_65%)] blur-2xl" />
        </div>
        <div className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 lg:py-32">
          <Reveal>
            <h2 className="font-display text-4xl leading-tight text-cream sm:text-5xl lg:text-6xl">
              Your first document is free.{" "}
              <span className="text-gold">No card required.</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mx-auto mt-6 max-w-xl text-lg text-cream/60">
              Join African creatives already using Manaja to win better deals.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <button
              type="button"
              onClick={openModal}
              className="group mt-10 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-9 py-4 text-base font-semibold text-bg transition-all duration-300 hover:bg-gold-soft hover:shadow-[0_16px_50px_-10px_rgba(201,151,42,0.6)]"
            >
              Get Early Access
              <Icon.arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </Reveal>
        </div>
      </section>

      {/* ===================================================================== */}
      {/*  FOOTER                                                                */}
      {/* ===================================================================== */}
      <footer className="border-t border-white/5 bg-bg">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-sm">
              <span className="font-display text-2xl text-cream">
                Manaja<span className="text-gold">.AI</span>
              </span>
              <p className="mt-3 text-sm leading-relaxed text-cream/50">
                You handle the talent. Manaja handles the business — contracts,
                proposals, and pricing for African creatives.
              </p>
              <div className="mt-5 flex items-center gap-3">
                {[
                  { icon: Icon.instagram, label: "Instagram" },
                  { icon: Icon.x, label: "X" },
                  { icon: Icon.linkedin, label: "LinkedIn" },
                ].map(({ icon: SocialIcon, label }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-gold/80 transition-all duration-300 hover:border-gold/40 hover:text-gold"
                  >
                    <SocialIcon className="h-4.5 w-4.5" />
                  </a>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/40">Product</p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li><a href="#features" className="text-cream/60 transition-colors hover:text-gold">Features</a></li>
                  <li><a href="#pricing" className="text-cream/60 transition-colors hover:text-gold">Pricing</a></li>
                  <li><a href="#how" className="text-cream/60 transition-colors hover:text-gold">How It Works</a></li>
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/40">Company</p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li><a href="#contact" className="text-cream/60 transition-colors hover:text-gold">Contact</a></li>
                  <li><a href="#creatives" className="text-cream/60 transition-colors hover:text-gold">For Creatives</a></li>
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/40">Legal</p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li><a href="#" className="text-cream/60 transition-colors hover:text-gold">Privacy Policy</a></li>
                  <li><a href="#" className="text-cream/60 transition-colors hover:text-gold">Terms</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/5 pt-6 text-sm text-cream/40 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Manaja.AI · All rights reserved.</p>
            <p>
              Built by <span className="text-cream/60">Lupandu</span> ·{" "}
              <span className="text-gold/80">manaja.ai</span>
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
