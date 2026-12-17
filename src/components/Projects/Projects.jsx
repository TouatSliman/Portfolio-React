import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";
import { AiFillGithub } from "react-icons/ai";
import { PageShell, Reveal, BackLink, Eyebrow, Chip } from "../ui";
import ProjectCard from "./ProjectCards";
import MouseHighlight from "../MouseHighlight";
import { PROJECTS, PROFILE } from "../../data/portfolio";
import dzb from "../../Assets/Projects/dzb.png";
import oe from "../../Assets/Projects/oe.png";
import lawdzImg from "../../Assets/Projects/lawdz.png";
import dr from "../../Assets/Projects/dr.png";
import ys from "../../Assets/Projects/ys.png";

const PROJECT_IMAGES = {
  lawdz: lawdzImg,
  doctoreach: dr,
  yadra: ys,
  dzbest: dzb,
  edu: oe,
};

function Projects() {
  return (
    <PageShell grid>
      <MouseHighlight />

      <BackLink />

      {/* Heading */}
      <header className="pb-14 pt-14 md:pt-20">
        <Reveal>
          <Eyebrow>Selected work</Eyebrow>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="mt-8 font-display text-4xl leading-[1.05] text-slate-100 md:text-6xl">
            Built, shipped,
            <span className="bg-gradient-to-r from-cyan-300 via-teal-300 to-sky-400 bg-clip-text italic text-transparent">
              {" "}
              deployed
            </span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-400">
            Full-stack applications designed, built and deployed on cloud
            platforms — each one a lesson in shipping, operating and
            defending software in the real world.
          </p>
        </Reveal>
      </header>

      {/* Projects grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.id} delay={(i % 3) * 90} className="h-full">
            <ProjectCard project={p} img={PROJECT_IMAGES[p.id]} />
          </Reveal>
        ))}

        {/* Security lab card */}
        <Reveal delay={90} className="h-full">
          <div className="flex h-full flex-col justify-between rounded-2xl border border-cyan-300/20 bg-gradient-to-b from-cyan-400/[0.07] to-slate-900/60 p-7">
            <div>
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.28em] text-cyan-300/90">
                🚩 Security labs
              </p>
              <h2 className="mb-3 font-display text-2xl text-slate-100">
                CTFs, writeups &amp; drills
              </h2>
              <p className="text-sm leading-relaxed text-slate-400">
                Capture-the-flag challenges, vulnerability analysis and lab
                work — the practice ground for my cloud security focus.
                Offense informs defense.
              </p>
            </div>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 no-underline transition-colors hover:text-cyan-200"
            >
              <AiFillGithub />
              Explore my GitHub
              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>

      {/* Stack legend */}
      <Reveal>
        <div className="mt-16 rounded-2xl border border-white/[0.06] bg-slate-900/40 p-7">
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.28em] text-slate-500">
            Stack across projects
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              "React",
              "Next.js",
              "TypeScript",
              "Node.js / Express",
              "Tailwind CSS",
              "MongoDB",
              "PostgreSQL",
              "REST APIs",
              "Docker",
              "CI/CD",
              "Render",
              "Firebase",
            ].map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </div>
        </div>
      </Reveal>
    </PageShell>
  );
}

export default Projects;