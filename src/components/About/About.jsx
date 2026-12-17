import React from "react";
import { FaLinkedinIn } from "react-icons/fa";
import { TbBrandGithubFilled } from "react-icons/tb";
import grd from "../../Assets/grd.png";
import team from "../../Assets/team0.jpg";
import univ from "../../Assets/univ.jpg";
import award from "../../Assets/award.png";
import event from "../../Assets/event.jpg";
import lab from "../../Assets/lab.jpg";
import stdio from "../../Assets/stdio.png";
import hackathon from "../../Assets/hackathon.jpg";
import {
  PageShell,
  Reveal,
  BackLink,
  Eyebrow,
  SectionCard,
  SocialLinks,
} from "../ui";
import {
  PROFILE,
  FACTS,
  SKILL_GROUPS,
  OFFSCREEN,
} from "../../data/portfolio";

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

/* ──────── small sub-components ──────── */

function GalleryItem({ item }) {
  return (
    <div
      role="listitem"
      tabIndex={0}
      aria-label={item.alt}
      className={[
        "group relative overflow-hidden rounded-2xl bg-slate-800 cursor-pointer ring-1 ring-white/10",
        "transition-all duration-300 hover:ring-cyan-300/30 hover:-translate-y-0.5",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60",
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
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-200">
          {item.caption}
        </span>
      </div>
    </div>
  );
}

/* ──────── main component ──────── */

export default function About() {
  return (
    <PageShell>
      <BackLink />

      {/* Hero */}
      <header className="pb-16 pt-16 text-center md:pb-24 md:pt-24">
        <Reveal>
          <Eyebrow>About me</Eyebrow>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="mt-9 font-display text-[2.7rem] leading-[1.05] text-slate-100 md:text-7xl">
            Cloud Security
            <br className="hidden md:block" />{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-teal-300 to-sky-400 bg-clip-text italic text-transparent">
              Engineer in training
            </span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm text-slate-500">
            <span>Networks &amp; Information Systems Security (RSSI)</span>
            <span
              className="inline-block h-1 w-1 rounded-full bg-slate-700"
              aria-hidden="true"
            />
            <span>CTF Competitor</span>
            <span
              className="inline-block h-1 w-1 rounded-full bg-slate-700"
              aria-hidden="true"
            />
            <span>{PROFILE.location}</span>
          </div>
        </Reveal>
        <Reveal delay={300}>
          <div
            className="mt-14 flex items-center justify-center gap-3"
            aria-hidden="true"
          >
            <span className="h-px w-16 bg-gradient-to-r from-transparent to-cyan-300/40" />
            <span className="h-1.5 w-1.5 rotate-45 border border-cyan-300/50" />
            <span className="h-px w-16 bg-gradient-to-l from-transparent to-cyan-300/40" />
          </div>
        </Reveal>
      </header>

      <div className="space-y-8 md:space-y-10">
        {/* Background */}
        <SectionCard label="Background" num="01" title="Who I am">
          <div className="grid gap-10 md:grid-cols-[1.5fr_1fr] md:gap-12">
            <div>
              <p className="leading-8 text-slate-300/90 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.8] first-letter:text-cyan-300">
                Hello! I'm a Master's student in Computer Science — Networks
                and Information Systems Security (RSSI) — from Sidi Bel Abbès,
                Algeria. My work sits at the intersection of networking,
                infrastructure and security: Linux administration, traffic
                analysis, vulnerability testing and CTF competition. On the
                build side I ship full-stack web applications with React and
                Node.js, deployed on cloud platforms.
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
                        <span
                          className="relative flex h-2 w-2"
                          aria-hidden="true"
                        >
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
          title="What I work with"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((col) => (
              <div
                key={col.title}
                className="group rounded-2xl border border-white/[0.06] bg-slate-900/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/25 hover:shadow-[0_20px_45px_-20px_rgba(34,211,238,0.2)]"
              >
                <div className="mb-5 flex items-baseline justify-between">
                  <h3 className="text-sm font-semibold tracking-wide text-slate-100">
                    {col.title}
                  </h3>
                  <span className="font-mono text-[11px] text-cyan-400/60">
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
                        className="mt-[7px] h-1 w-1 min-w-[4px] rotate-45 bg-cyan-300/60"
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
                className="flex gap-4 rounded-2xl border border-white/[0.06] bg-slate-900/50 p-6 transition-colors duration-300 hover:border-cyan-300/20"
              >
                <div className="flex h-11 w-11 min-w-[44px] items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-400/[0.07] text-xl">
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
            className="relative overflow-hidden rounded-[28px] border border-cyan-300/15 bg-gradient-to-b from-slate-900/80 to-[#0a1628] px-6 py-16 text-center md:py-20"
          >
            <div className="pointer-events-none absolute -top-20 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-400/[0.08] blur-3xl" />
            <p className="relative mb-5 font-mono text-[11px] uppercase tracking-[0.3em] text-cyan-300/80">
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
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-7 py-3 text-sm font-semibold text-slate-950 no-underline shadow-[0_14px_35px_-12px_rgba(34,211,238,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-cyan-200"
              >
                <FaLinkedinIn />
                LinkedIn
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3 text-sm text-slate-200 no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-300/50 hover:text-cyan-200"
              >
                <TbBrandGithubFilled />
                GitHub
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3 text-sm text-slate-200 no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-300/50 hover:text-cyan-200"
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
            <SocialLinks className="relative mt-10 justify-center" />
          </section>
        </Reveal>
      </div>
    </PageShell>
  );
}