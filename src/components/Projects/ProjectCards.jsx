import { MdArrowOutward } from "react-icons/md";
import { BsGithub } from "react-icons/bs";
import { Chip } from "../ui";

function ProjectCard({ project, img }) {
  const { title, description, tags, demoLink, ghLink, category } = project;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-slate-900/50 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/25 hover:shadow-[0_25px_60px_-25px_rgba(34,211,238,0.25)]">
      {/* Cover */}
      <div className="relative h-44 overflow-hidden">
        {img ? (
          <img
            src={img}
            alt={`${title} preview`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-slate-800/60 font-mono text-xs text-slate-600">
            {title}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
        <span className="absolute left-3 top-3 rounded-full border border-cyan-300/30 bg-[#0B1120]/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300">
          {category}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <h2 className="font-display text-xl text-slate-100">{title}</h2>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
          {description}
        </p>

        {/* Tags */}
        <div className="mt-5 flex flex-wrap gap-2">
          {tags.map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
        </div>

        {/* Links */}
        <div className="mt-6 flex gap-5 border-t border-white/[0.06] pt-4">
          {ghLink && (
            <a
              href={ghLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-slate-300 no-underline transition-colors hover:text-cyan-300"
            >
              <BsGithub />
              Code
            </a>
          )}
          {demoLink && (
            <a
              href={demoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-2 text-sm font-medium text-cyan-300 no-underline transition-colors hover:text-cyan-200"
            >
              Live demo
              <MdArrowOutward className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;