import { Link } from "react-router-dom";
import { FaArrowRight, FaDownload } from "react-icons/fa6";
import {
  PageShell,
  Reveal,
  Eyebrow,
  TerminalCard,
  SocialLinks,
  Chip,
} from "../ui";
import Type from "./Type";
import MouseHighlight from "../MouseHighlight";
import cStudent from "../../Assets/cstudent.png";
import {
  PROFILE,
  TERMINAL_LINES,
  FOCUS,
  STATS,
} from "../../data/portfolio";

function Home() {
  const [first, last, ...rest] = PROFILE.name.split(" ");

  return (
    <PageShell grid>
      <MouseHighlight />

      {/* Hero */}
      <section className="grid items-center gap-12 pt-8 md:pt-14 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left: identity */}
        <div>
          <Reveal>
            <Eyebrow>
              {PROFILE.degreeShort} — Cloud Security
            </Eyebrow>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-7 font-display text-5xl leading-[1.02] text-slate-100 md:text-7xl">
              {first} {last}
              <span className="block bg-gradient-to-r from-cyan-300 via-teal-300 to-sky-400 bg-clip-text italic text-transparent">
                {rest.join(" ")}
              </span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 h-10 font-display text-2xl italic text-slate-300 md:text-3xl">
              <Type />
            </p>
          </Reveal>

          <Reveal delay={240}>
            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400">
              Master's student in Networks &amp; Information Systems Security,
              building secure full-stack applications and hardening the
              infrastructure they run on — from IAM policies to CI/CD
              pipelines.
            </p>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold text-slate-950 no-underline shadow-[0_14px_35px_-12px_rgba(34,211,238,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-cyan-200"
              >
                View projects
                <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/resume"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm text-slate-200 no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-300/50 hover:text-cyan-200"
              >
                <FaDownload className="text-xs" />
                Resume
              </Link>
              <SocialLinks className="ml-1" />
            </div>
          </Reveal>
        </div>

        {/* Right: portrait + terminal */}
        <div className="space-y-6">
          <Reveal delay={200}>
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[32px] bg-cyan-400/[0.08] blur-2xl"
              />
              <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-slate-900/60">
                <img
                  src={cStudent}
                  alt="Sliman Touat Mustapha"
                  className="w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B1120] to-transparent" />
              </div>
              <Chip className="absolute -left-3 top-6 border-cyan-300/30 bg-[#0B1120]/90 text-cyan-300">
                ☁️ cloud
              </Chip>
              <Chip className="absolute -right-3 top-1/3 border-cyan-300/30 bg-[#0B1120]/90 text-cyan-300">
                🛰️ networks
              </Chip>
              <Chip className="absolute -left-2 bottom-10 border-cyan-300/30 bg-[#0B1120]/90 text-cyan-300">
                🐧 linux
              </Chip>
            </div>
          </Reveal>

          <Reveal delay={300}>
            <TerminalCard lines={TERMINAL_LINES} />
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <Reveal delay={120}>
        <div className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.06] sm:grid-cols-3">
          {STATS.map((s) => (
            <div
              key={s.value}
              className="bg-[#0D1424] px-6 py-7 text-center transition-colors hover:bg-[#101a2e]"
            >
              <p className="font-display text-3xl italic text-cyan-300">
                {s.value}
              </p>
              <p className="mt-2 text-xs leading-5 text-slate-500">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Focus areas */}
      <section aria-label="Focus areas" className="mt-24">
        <Reveal>
          <div className="mb-10">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.28em] text-cyan-300/90">
              Focus areas
            </p>
            <h2 className="font-display text-3xl text-slate-100 md:text-4xl">
              Where I operate
            </h2>
          </div>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FOCUS.map((f, i) => (
            <Reveal key={f.title} delay={i * 80}>
              <div className="group h-full rounded-2xl border border-white/[0.06] bg-slate-900/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/25 hover:shadow-[0_20px_45px_-20px_rgba(34,211,238,0.2)]">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-400/[0.07] text-xl">
                  <span aria-hidden="true">{f.icon}</span>
                </div>
                <h3 className="mb-2 text-sm font-semibold tracking-wide text-slate-100">
                  {f.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-400">
                  {f.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA strip */}
      <Reveal>
        <section className="relative mt-24 overflow-hidden rounded-[28px] border border-cyan-300/15 bg-gradient-to-b from-slate-900/80 to-[#0a1628] px-6 py-14 text-center">
          <div className="pointer-events-none absolute -top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-400/[0.08] blur-3xl" />
          <h2 className="relative font-display text-3xl italic text-slate-100 md:text-4xl">
            Let's secure something together
          </h2>
          <p className="relative mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-400">
            Open to internships, collaborations and good conversations about
            cloud, networks and security.
          </p>
          <div className="relative mt-9 flex flex-wrap justify-center gap-3">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-7 py-3 text-sm font-semibold text-slate-950 no-underline shadow-[0_14px_35px_-12px_rgba(34,211,238,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-cyan-200"
            >
              More about me
            </Link>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3 text-sm text-slate-200 no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-300/50 hover:text-cyan-200"
            >
              Get in touch
            </a>
          </div>
        </section>
      </Reveal>
    </PageShell>
  );
}

export default Home;