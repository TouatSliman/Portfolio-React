import React from "react";
import { Link } from "react-router-dom";
import { FaLinkedinIn, FaArrowLeft } from "react-icons/fa";
import { TbBrandGithubFilled } from "react-icons/tb";
import grd from "../../Assets/grd.png";
import team from "../../Assets/team0.jpg";
import univ from "../../Assets/univ.jpg";
import award from "../../Assets/award.png";
import event from "../../Assets/event.jpg";
import lab from "../../Assets/lab.jpg";
import stdio from "../../Assets/stdio.png";
import hackathon from "../../Assets/hackathon.jpg";

// ─────────────────────────────────────────────────────────────────
// Gallery photo data — replace src with your actual image imports
// e.g. import ctf1 from "../../Assets/gallery/ctf1.jpg";
// ─────────────────────────────────────────────────────────────────
const GALLERY_ITEMS = [
  {
    id: 1,
    src: stdio,
    alt: "Me at the terminal",
    caption: "Me at the terminal",
    featured: true,
  },
  { id: 2, src: univ, alt: "University", caption: "University" },
  { id: 3, src: hackathon, alt: "Team Hackathon", caption: "Team Hackathon" },
  { id: 4, src: award, alt: "Award Ceremony", caption: "Award Ceremony" },
  { id: 5, src: lab, alt: "Lab Session", caption: "Lab Session" },
  { id: 6, src: event, alt: "Campus Event", caption: "Campus Event" },
  { id: 7, src: team, alt: "CTF Team", caption: "CTF Team" },
  { id: 8, src: grd, alt: "Graduation", caption: "Graduation" },
];

const FACTS = [
  { label: "Based in", value: "Sidi Bel Abbès, Algeria" },
  { label: "Role", value: "Full-Stack Developer" },
  { label: "Focus", value: "Web × Security" },
  { label: "Status", value: "Open to opportunities", live: true },
];

const SKILLS = [
  {
    num: "01",
    title: "Frontend & UI",
    items: [
      "React (Hooks, Context, Suspense)",
      "TypeScript & modern ESNext",
      "TailwindCSS / CSS Modules",
      "Accessibility & performance",
    ],
  },
  {
    num: "02",
    title: "Backend & APIs",
    items: [
      "Node.js (Express, NestJS)",
      "RESTful APIs & GraphQL",
      "PostgreSQL & MongoDB",
      "Auth & testing (Jest, Supertest)",
    ],
  },
  {
    num: "03",
    title: "DevOps & Tooling",
    items: [
      "Git, GitHub Actions, CI/CD",
      "Docker & containerization",
      "AWS (S3, EC2, Lambda)",
      "Monitoring & security",
    ],
  },
];

const OFFSCREEN = [
  {
    icon: "🥋",
    title: "Judo & Martial Arts",
    text: "Training in Judo has instilled discipline, perseverance, and strategic thinking — qualities that translate directly into technical work.",
  },
  {
    icon: "📚",
    title: "Reading & Learning",
    text: "Constantly reading — technical books, novels, philosophy. Curiosity drives everything I do, from networking theory to history.",
  },
];

/* ──────── scroll reveal ──────── */

function Reveal({ children, delay = 0, className = "" }) {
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

/* ──────── small sub-components ──────── */

function GalleryItem({ item }) {
  return (
    <div
      role="listitem"
      tabIndex={0}
      aria-label={item.alt}
      className={[
        "group relative overflow-hidden rounded-2xl bg-slate-800 cursor-pointer ring-1 ring-white/10",
        "transition-all duration-300 hover:ring-teal-300/30 hover:-translate-y-0.5",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300/60",
        item.featured ? "col-span-2 row-span-2" : "",
      ].join(" ")}
    >
      {item.src ? (
        <img
          src={item.src}
          alt={item.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center text-xs text-slate-600">
          <svg
            className="opacity-40"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="M21 15l-5-5L5 21" />
          </svg>
          <span>{item.caption}</span>
        </div>
      )}
      {/* Hover overlay */}
      <div className="absolute inset-0 flex items-end bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal-200">
          {item.caption}
        </span>
      </div>
    </div>
  );
}

function SectionCard({ label, num, title, children }) {
  return (
    <Reveal>
      <section
        aria-label={label}
        className="relative overflow-hidden rounded-[28px] border border-white/[0.06] bg-gradient-to-b from-slate-800/40 via-slate-900/40 to-slate-900/60 p-7 shadow-[0_30px_80px_-40px_rgba(2,6,23,0.9)] md:p-12"
      >
        {/* Top shimmer line */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-300/30 to-transparent" />
        {/* Soft inner glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-20%,rgba(45,212,191,0.06),transparent_60%)]" />
        {/* Decorative section number */}
        <span className="pointer-events-none absolute -top-8 right-4 select-none font-display text-[9rem] italic leading-none text-white/[0.03]">
          {num}
        </span>

        <div className="relative">
          <p className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-teal-300/90">
            <span className="h-px w-8 bg-teal-300/40" aria-hidden="true" />
            {label}
          </p>
          <h2 className="mb-9 font-display text-3xl leading-[1.1] text-slate-100 md:text-[2.6rem]">
            {title}
          </h2>
          {children}
        </div>
      </section>
    </Reveal>
  );
}

/* ──────── main component ──────── */

export default function About() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#0F172A] font-sans text-slate-400">
      {/* Ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-44 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-teal-400/[0.07] blur-[130px]" />
        <div className="absolute right-[-12%] top-1/3 h-[380px] w-[520px] rounded-full bg-sky-500/[0.05] blur-[130px]" />
        <div className="absolute bottom-[-10%] left-[-10%] h-[360px] w-[480px] rounded-full bg-teal-400/[0.04] blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-5 pb-24 pt-10 md:px-8">
        {/* Back link */}
        <Link
          to="/"
          className="group inline-flex items-center gap-3 text-[13px] tracking-wide text-slate-400 transition-colors hover:text-teal-300"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 transition-all duration-300 group-hover:-translate-x-1 group-hover:border-teal-300/40">
            <FaArrowLeft className="text-xs" />
          </span>
          <span>Sliman Touat</span>
        </Link>

        {/* Hero */}
        <header className="pb-16 pt-16 text-center md:pb-24 md:pt-24">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-teal-400/[0.06] px-5 py-1.5 font-mono text-[11px] uppercase tracking-[0.3em] text-teal-300">
              About me
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-9 font-display text-[2.7rem] leading-[1.05] text-slate-100 md:text-7xl">
              Full-Stack Developer
              <br className="hidden md:block" />{" "}
              <span className="bg-gradient-to-r from-teal-300 via-cyan-300 to-sky-400 bg-clip-text italic text-transparent">
                &amp; Security Enthusiast
              </span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm text-slate-500">
              <span>Computer Science Student</span>
              <span
                className="inline-block h-1 w-1 rounded-full bg-slate-700"
                aria-hidden="true"
              />
              <span>CTF Competitor</span>
              <span
                className="inline-block h-1 w-1 rounded-full bg-slate-700"
                aria-hidden="true"
              />
              <span>Sidi Bel Abbès, Algeria</span>
            </div>
          </Reveal>
          <Reveal delay={300}>
            <div
              className="mt-14 flex items-center justify-center gap-3"
              aria-hidden="true"
            >
              <span className="h-px w-16 bg-gradient-to-r from-transparent to-teal-300/40" />
              <span className="h-1.5 w-1.5 rotate-45 border border-teal-300/50" />
              <span className="h-px w-16 bg-gradient-to-l from-transparent to-teal-300/40" />
            </div>
          </Reveal>
        </header>

        <div className="space-y-8 md:space-y-10">
          {/* Background */}
          <SectionCard label="Background" num="01" title="Who I am">
            <div className="grid gap-10 md:grid-cols-[1.5fr_1fr] md:gap-12">
              <div>
                <p className="leading-8 text-slate-300/90 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.8] first-letter:text-teal-300">
                  Hello! I'm a passionate full-stack developer from Sidi Bel
                  Abbès, Algeria, with a strong background in software
                  development — focused on building responsive, user-friendly
                  web applications and exploring the intersection of networking
                  and cybersecurity.
                </p>
                <p className="mt-7 rounded-xl border border-white/[0.06] bg-slate-950/70 px-4 py-3 font-mono text-xs text-slate-500">
                  <span className="text-teal-400/80">~ $</span> oh i forgot to
                  mention that i use arch linux by the way <span>😀</span>
                </p>
              </div>

              {/* Quick facts */}
              <div className="relative rounded-2xl border border-white/[0.07] bg-slate-900/60 p-6">
                <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.25em] text-slate-500">
                  Quick facts
                </p>
                <dl className="space-y-4">
                  {FACTS.map((f) => (
                    <div
                      key={f.label}
                      className="flex items-baseline justify-between gap-4 border-b border-white/[0.05] pb-3 last:border-0 last:pb-0"
                    >
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                        {f.label}
                      </dt>
                      <dd className="flex items-center gap-2 text-right text-sm text-slate-200">
                        {f.live && (
                          <span className="relative flex h-2 w-2" aria-hidden="true">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-60" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-400" />
                          </span>
                        )}
                        {f.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </SectionCard>

          {/* Technical Expertise */}
          <SectionCard
            label="Technical Expertise"
            num="02"
            title="What I build with"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SKILLS.map((col) => (
                <div
                  key={col.title}
                  className="group rounded-2xl border border-white/[0.06] bg-slate-900/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal-300/25 hover:shadow-[0_20px_45px_-20px_rgba(45,212,191,0.2)]"
                >
                  <div className="mb-5 flex items-baseline justify-between">
                    <h3 className="text-sm font-semibold tracking-wide text-slate-100">
                      {col.title}
                    </h3>
                    <span className="font-mono text-[11px] text-teal-400/60">
                      {col.num}
                    </span>
                  </div>
                  <ul className="space-y-2.5">
                    {col.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-slate-400"
                      >
                        <span
                          className="mt-[7px] h-1 w-1 min-w-[4px] rotate-45 bg-teal-300/60"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </SectionCard>

          {/* Gallery */}
          <SectionCard label="Gallery" num="03" title="Moments & memories">
            {/*
              Gallery grid: 4 columns on desktop.
              First item (featured) spans 2 cols × 2 rows.
            */}
            <div
              role="list"
              className="grid grid-cols-2 gap-3 md:grid-cols-4"
              style={{ gridAutoRows: "clamp(80px, 14vw, 140px)" }}
            >
              {GALLERY_ITEMS.map((item) => (
                <GalleryItem key={item.id} item={item} />
              ))}
            </div>
          </SectionCard>

          {/* Beyond Tech */}
          <SectionCard
            label="Beyond Tech"
            num="04"
            title="Life outside the terminal"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {OFFSCREEN.map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4 rounded-2xl border border-white/[0.06] bg-slate-900/50 p-6 transition-colors duration-300 hover:border-teal-300/20"
                >
                  <div className="flex h-11 w-11 min-w-[44px] items-center justify-center rounded-xl border border-teal-300/20 bg-teal-400/[0.07] text-xl">
                    <span aria-hidden="true">{item.icon}</span>
                  </div>
                  <div>
                    <h4 className="mb-2 text-sm font-semibold text-slate-100">
                      {item.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-slate-400">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          {/* Contact */}
          <Reveal>
            <section
              aria-label="Contact"
              className="relative overflow-hidden rounded-[28px] border border-teal-300/15 bg-gradient-to-b from-slate-900/80 to-[#0a1628] px-6 py-16 text-center md:py-20"
            >
              <div className="pointer-events-none absolute -top-20 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-teal-400/[0.08] blur-3xl" />
              <p className="relative mb-5 font-mono text-[11px] uppercase tracking-[0.3em] text-teal-300/80">
                Contact
              </p>
              <h2 className="relative mb-4 font-display text-4xl italic text-slate-100 md:text-5xl">
                Let's connect
              </h2>
              <p className="relative mx-auto mb-11 max-w-md text-sm leading-relaxed text-slate-400">
                Open to new opportunities, collaborations, or just a good
                conversation about networking and security.
              </p>
              <div className="relative flex flex-wrap justify-center gap-3">
                <a
                  href="https://www.linkedin.com/in/mustapha-touat/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-teal-300 px-7 py-3 text-sm font-semibold text-slate-950 no-underline shadow-[0_14px_35px_-12px_rgba(45,212,191,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-200"
                >
                  <FaLinkedinIn />
                  LinkedIn
                </a>
                <a
                  href="https://github.com/touatsliman"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3 text-sm text-slate-200 no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-300/50 hover:text-teal-200"
                >
                  <TbBrandGithubFilled />
                  GitHub
                </a>
                <a
                  href="mailto:touat_mustapha@outlook.com"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3 text-sm text-slate-200 no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-300/50 hover:text-teal-200"
                >
                  <svg
                    width="16"
                    height="16"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M20 4H4C2.897 4 2 4.897 2 6v12c0 1.103.897 2 2 2h16c1.103 0 2-.897 2-2V6c0-1.103-.897-2-2-2zm0 2l-8 5-8-5h16zm0 12H4V8l8 5 8-5v10z" />
                  </svg>
                  Email
                </a>
              </div>
            </section>
          </Reveal>
        </div>
      </div>
    </div>
  );
}