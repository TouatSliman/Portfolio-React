import React from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaFacebook, FaLinkedinIn } from "react-icons/fa";
import {
  AiFillGithub,
  AiFillInstagram,
} from "react-icons/ai";
import { PROFILE } from "../data/portfolio";

/* ──────── scroll reveal ──────── */

export function Reveal({ children, delay = 0, className = "" }) {
  const ref = React.useRef(null);
  const [shown, setShown] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ──────── page chrome ──────── */

export function PageShell({ children, grid = false, className = "" }) {
  return (
    <div
      className={`relative min-h-screen overflow-x-clip bg-[#0B1120] font-sans text-slate-400 ${className}`}
    >
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-44 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-cyan-400/[0.07] blur-[130px]" />
        <div className="absolute right-[-12%] top-1/3 h-[380px] w-[520px] rounded-full bg-teal-500/[0.05] blur-[130px]" />
        <div className="absolute bottom-0 left-[-10%] h-[360px] w-[480px] rounded-full bg-cyan-400/[0.04] blur-[130px]" />
      </div>
      {grid && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(148,163,184,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.35) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse 90% 60% at 50% 0%, black 40%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 90% 60% at 50% 0%, black 40%, transparent 100%)",
          }}
        />
      )}
      <div className="relative mx-auto w-full max-w-6xl px-5 pb-24 pt-10 md:px-8">
        {children}
      </div>
    </div>
  );
}

export function BackLink({ to = "/" }) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-3 text-[13px] tracking-wide text-slate-400 no-underline transition-colors hover:text-cyan-300"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 transition-all duration-300 group-hover:-translate-x-1 group-hover:border-cyan-300/40">
        <FaArrowLeft className="text-xs" />
      </span>
      <span>{PROFILE.shortName}</span>
    </Link>
  );
}

export function Eyebrow({ children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-400/[0.06] px-5 py-1.5 font-mono text-[11px] uppercase tracking-[0.3em] text-cyan-300 ${className}`}
    >
      {children}
    </span>
  );
}

export function MonoLabel({ children, className = "" }) {
  return (
    <p
      className={`mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-cyan-300/90 ${className}`}
    >
      <span className="h-px w-8 bg-cyan-300/40" aria-hidden="true" />
      {children}
    </p>
  );
}

export function Chip({ children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-white/10 bg-slate-900/60 px-3 py-1 font-mono text-[11px] tracking-wide text-slate-300 ${className}`}
    >
      {children}
    </span>
  );
}

/* ──────── section card ──────── */

export function SectionCard({ label, num, title, children }) {
  return (
    <Reveal>
      <section
        aria-label={label}
        className="relative overflow-hidden rounded-[28px] border border-white/[0.06] bg-gradient-to-b from-slate-800/40 via-slate-900/40 to-slate-900/60 p-7 shadow-[0_30px_80px_-40px_rgba(2,6,23,0.9)] md:p-12"
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/30 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-20%,rgba(34,211,238,0.06),transparent_60%)]" />
        <span className="pointer-events-none absolute -top-8 right-4 select-none font-display text-[9rem] italic leading-none text-white/[0.03]">
          {num}
        </span>

        <div className="relative">
          <MonoLabel>{label}</MonoLabel>
          <h2 className="mb-9 font-display text-3xl leading-[1.1] text-slate-100 md:text-[2.6rem]">
            {title}
          </h2>
          {children}
        </div>
      </section>
    </Reveal>
  );
}

/* ──────── terminal card ──────── */

export function TerminalCard({ lines, className = "" }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-white/10 bg-slate-950/85 shadow-[0_30px_80px_-40px_rgba(2,6,23,0.95)] ${className}`}
    >
      <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        <span className="ml-3 font-mono text-[11px] text-slate-500">
          sliman@arch: ~
        </span>
      </div>
      <div className="space-y-3 px-5 py-5 font-mono text-[13px] leading-relaxed">
        {lines.map((l) => (
          <div key={l.cmd}>
            <p>
              <span className="text-teal-300/80">~ $</span>{" "}
              <span className="text-slate-200">{l.cmd}</span>
            </p>
            {l.out && <p className="mt-1 pl-4 text-slate-400">{l.out}</p>}
          </div>
        ))}
        <p className="text-slate-500">
          <span className="text-teal-300/80">~ $</span>{" "}
          <span className="inline-block h-4 w-2 translate-y-[3px] animate-pulse bg-teal-300/80" />
        </p>
      </div>
    </div>
  );
}

/* ──────── social links ──────── */

const SOCIALS = [
  { key: "github", label: "GitHub", icon: <AiFillGithub /> },
  { key: "linkedin", label: "LinkedIn", icon: <FaLinkedinIn /> },
  { key: "facebook", label: "Facebook", icon: <FaFacebook /> },
  { key: "instagram", label: "Instagram", icon: <AiFillInstagram /> },
];

export function SocialLinks({ className = "" }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {SOCIALS.map((s) => (
        <a
          key={s.key}
          href={PROFILE.links[s.key]}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-lg text-slate-400 no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-300/40 hover:text-cyan-300"
        >
          {s.icon}
        </a>
      ))}
    </div>
  );
}