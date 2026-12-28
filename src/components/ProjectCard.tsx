import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

type Props = {
  project: Project;
  priority?: boolean;
};

export function ProjectCard({ project, priority = false }: Props) {
  return (
    <article className="card-lift group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
      <Link
        href={`/proyectos/${project.slug}/`}
        className="relative block overflow-hidden border-b border-line bg-paper-deep"
        aria-label={`Ver caso de estudio de ${project.shortTitle}`}
      >
        <div className="flex items-center gap-2 border-b border-line bg-surface px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="size-2 rounded-full bg-line-strong" />
            <span className="size-2 rounded-full bg-line-strong" />
            <span className="size-2 rounded-full bg-line-strong" />
          </span>
          <span className="ml-2 truncate rounded-md bg-paper px-2 py-0.5 text-[11px] font-medium text-muted">
            {project.demoUrl.replace("https://", "").replace(/\/$/, "")}
          </span>
        </div>
        <div className="aspect-[16/10] overflow-hidden">
          <img
            src={project.cover}
            alt={project.coverAlt}
            width={1600}
            height={1000}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.025]"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
          <span className="rounded-full bg-accent-soft px-2.5 py-1 text-accent-dark">
            {project.category}
          </span>
          <span className="text-muted">{project.year}</span>
        </div>

        <h3 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-tight text-ink">
          <Link
            href={`/proyectos/${project.slug}/`}
            className="transition-colors hover:text-accent"
          >
            {project.shortTitle}
          </Link>
        </h3>
        <p className="mt-2 text-[15px] leading-relaxed text-muted text-pretty">
          {project.tagline}
        </p>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tecnologías">
          {project.stack.slice(0, 5).map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-line bg-paper px-2 py-1 text-[11px] font-medium text-ink/80"
            >
              {tech}
            </li>
          ))}
          {project.stack.length > 5 && (
            <li className="rounded-md border border-line bg-paper px-2 py-1 text-[11px] font-medium text-muted">
              +{project.stack.length - 5}
            </li>
          )}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-5">
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent"
          >
            Abrir demo
            <ArrowUpRight className="size-4" aria-hidden="true" />
            <span className="sr-only">de {project.shortTitle} (se abre en una pestaña nueva)</span>
          </a>
          <Link
            href={`/proyectos/${project.slug}/`}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2.5 text-sm font-semibold text-ink transition-colors hover:text-accent"
          >
            Ver caso
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
