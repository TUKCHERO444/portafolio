import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Lock,
  Mail,
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import {
  PROJECTS,
  SITE,
  getAdjacentProjects,
  getProject,
} from "@/data/projects";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Proyecto no encontrado" };

  return {
    title: project.shortTitle,
    description: project.tagline,
    alternates: { canonical: `/proyectos/${project.slug}/` },
    openGraph: {
      title: `${project.title} · César Guerrero`,
      description: project.tagline,
      url: `/proyectos/${project.slug}/`,
      type: "article",
      images: [
        {
          url: project.cover,
          alt: project.coverAlt,
        },
      ],
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(project.slug);

  return (
    <>
      <SiteHeader />
      <main id="main">
        <article>
          {/* Header */}
          <header className="border-b border-line bg-surface">
            <div className="mx-auto max-w-[1200px] px-5 pb-12 pt-8 sm:px-8 sm:pb-16">
              <Link
                href="/#proyectos"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-ink"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                Volver a proyectos
              </Link>

              <div className="mt-8 max-w-4xl">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                  <span className="rounded-full bg-accent-soft px-3 py-1 text-accent-dark">
                    {project.category}
                  </span>
                  <span className="text-muted">{project.year}</span>
                </div>

                <h1 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.4rem] text-balance">
                  {project.title}
                </h1>
                <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted text-pretty">
                  {project.tagline}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
                  >
                    {project.demoLabel}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                  <a
                    href={project.showcaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink"
                  >
                    <GithubIcon className="size-4" />
                    Vitrina en GitHub
                    <ArrowUpRight className="size-3.5 text-muted" aria-hidden="true" />
                  </a>
                </div>

                {project.demoLinks && project.demoLinks.length > 1 && (
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
                    <span className="text-muted">Tiendas en vivo:</span>
                    {project.demoLinks.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-paper px-3 py-1.5 font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                      >
                        {link.label}
                        <ExternalLink className="size-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-10 overflow-hidden rounded-2xl border border-line bg-paper shadow-card">
                <div className="flex items-center gap-2 border-b border-line bg-surface px-4 py-3">
                  <span className="flex gap-1.5" aria-hidden="true">
                    <span className="size-2.5 rounded-full bg-line-strong" />
                    <span className="size-2.5 rounded-full bg-line-strong" />
                    <span className="size-2.5 rounded-full bg-line-strong" />
                  </span>
                  <span className="ml-2 truncate rounded-md bg-paper px-2.5 py-1 text-xs font-medium text-muted">
                    {project.demoUrl.replace("https://", "").replace(/\/$/, "")}
                  </span>
                </div>
                <img
                  src={project.cover}
                  alt={project.coverAlt}
                  width={1600}
                  height={1000}
                  className="aspect-[16/9] w-full object-cover object-top"
                  fetchPriority="high"
                />
              </div>
            </div>
          </header>

          {/* Body */}
          <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14 lg:py-20">
            <div className="min-w-0 space-y-14">
              <section aria-labelledby="reto">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  Contexto
                </p>
                <h2
                  id="reto"
                  className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
                >
                  El reto
                </h2>
                <div className="prose-copy mt-4 max-w-3xl text-[15px] leading-relaxed text-muted">
                  {project.challenge.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>

              <section aria-labelledby="construi">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  Solución
                </p>
                <h2
                  id="construi"
                  className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
                >
                  Qué construí
                </h2>
                <ul className="mt-5 grid gap-3">
                  {project.built.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-xl border border-line bg-surface px-4 py-3.5 text-[15px] leading-relaxed text-ink/85"
                    >
                      <CheckCircle2
                        className="mt-0.5 size-5 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="decisiones">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  Criterio técnico
                </p>
                <h2
                  id="decisiones"
                  className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
                >
                  Decisiones destacadas
                </h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {project.decisions.map((decision, index) => (
                    <div
                      key={decision.title}
                      className="rounded-2xl border border-line bg-surface p-5 sm:p-6"
                    >
                      <span className="font-display text-sm font-semibold text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-2 font-display text-lg font-semibold leading-snug tracking-tight text-ink">
                        {decision.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {decision.text}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section aria-labelledby="evidencia">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  Evidencia
                </p>
                <h2
                  id="evidencia"
                  className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
                >
                  Números y calidad
                </h2>
                <dl className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-2xl border border-line bg-surface p-5"
                    >
                      <dd className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                        {metric.value}
                      </dd>
                      <dt className="mt-1.5 text-xs leading-snug text-muted">
                        {metric.label}
                      </dt>
                    </div>
                  ))}
                </dl>
              </section>

              <section aria-labelledby="galeria">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  Capturas reales
                </p>
                <h2
                  id="galeria"
                  className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
                >
                  Galería
                </h2>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  {project.gallery.map((image) => (
                    <figure
                      key={image.src}
                      className="overflow-hidden rounded-2xl border border-line bg-surface"
                    >
                      <div className="aspect-[16/10] overflow-hidden border-b border-line bg-paper-deep">
                        <img
                          src={image.src}
                          alt={image.alt}
                          width={1600}
                          height={1000}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                      <figcaption className="px-4 py-3 text-xs leading-relaxed text-muted">
                        {image.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <aside className="space-y-5 self-start lg:sticky lg:top-24">
              <div className="rounded-2xl border border-line bg-night p-5 text-white shadow-card sm:p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/50">
                  Demo pública
                </p>
                <h2 className="mt-1.5 font-display text-xl font-semibold tracking-tight">
                  Pruébalo ahora
                </h2>

                {project.demoLinks && project.demoLinks.length > 0 ? (
                  <div className="mt-4 space-y-2">
                    {project.demoLinks.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-lg border border-white/15 px-3 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/50 hover:bg-white/5"
                      >
                        {link.label}
                        <ArrowUpRight className="size-4 text-white/60" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                ) : (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-accent-soft"
                  >
                    Abrir demo
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                )}

                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/50">
                    Cuentas de prueba
                  </p>
                  <ul className="mt-3 space-y-3">
                    {project.demoAccounts.map((account) => (
                      <li key={account.role + account.user} className="text-xs">
                        <p className="font-semibold text-white/90">{account.role}</p>
                        {account.note && (
                          <p className="mt-0.5 text-white/50">{account.note}</p>
                        )}
                        <div className="mt-1.5 space-y-1 font-mono text-[11px] text-white/85">
                          <p className="flex items-center justify-between gap-2 rounded-md bg-white/[0.07] px-2.5 py-1.5">
                            <span className="truncate">{account.user}</span>
                          </p>
                          <p className="flex items-center justify-between gap-2 rounded-md bg-white/[0.07] px-2.5 py-1.5">
                            <span className="truncate">{account.pass}</span>
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-[11px] leading-relaxed text-white/50">
                    {project.demoNote}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-6">
                <h2 className="font-display text-lg font-semibold tracking-tight text-ink">
                  Ficha del proyecto
                </h2>
                <dl className="mt-4 space-y-4 text-sm">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                      Rol
                    </dt>
                    <dd className="mt-1 text-ink/85">{project.role}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                      Stack
                    </dt>
                    <dd className="mt-2 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-line bg-paper px-2 py-0.5 text-xs font-medium text-ink/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                      Vitrina pública
                    </dt>
                    <dd className="mt-1.5">
                      <a
                        href={project.showcaseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-accent hover:underline"
                      >
                        <GithubIcon className="size-4" />
                        Ver README y capturas
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                  <div className="rounded-lg border border-line bg-paper px-3 py-2.5">
                    <dt className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                      <Lock className="size-3.5 text-muted" aria-hidden="true" />
                      Código fuente privado
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed text-muted">
                      Disponible para revisión técnica: videollamada guiada, extracto o
                      acceso temporal de solo lectura.
                    </dd>
                  </div>
                </dl>
                <a
                  href={`mailto:${SITE.email}?subject=${encodeURIComponent(
                    `Consulta sobre ${project.shortTitle}`,
                  )}`}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-line-strong px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  Solicitar revisión del código
                </a>
              </div>
            </aside>
          </div>

          {/* Prev / Next */}
          <nav
            aria-label="Más proyectos"
            className="border-t border-line bg-surface"
          >
            <div className="mx-auto grid max-w-[1200px] gap-4 px-5 py-10 sm:grid-cols-2 sm:px-8">
              {prev ? (
                <Link
                  href={`/proyectos/${prev.slug}/`}
                  className="card-lift group flex flex-col rounded-2xl border border-line bg-paper p-5"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                    <ArrowLeft className="size-3.5" aria-hidden="true" />
                    Proyecto anterior
                  </span>
                  <span className="mt-1.5 font-display text-lg font-semibold tracking-tight text-ink group-hover:text-accent">
                    {prev.shortTitle}
                  </span>
                </Link>
              ) : (
                <Link
                  href="/#proyectos"
                  className="card-lift group flex flex-col rounded-2xl border border-line bg-paper p-5"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                    <ArrowLeft className="size-3.5" aria-hidden="true" />
                    Volver
                  </span>
                  <span className="mt-1.5 font-display text-lg font-semibold tracking-tight text-ink group-hover:text-accent">
                    Todos los proyectos
                  </span>
                </Link>
              )}
              {next ? (
                <Link
                  href={`/proyectos/${next.slug}/`}
                  className="card-lift group flex flex-col rounded-2xl border border-line bg-paper p-5 sm:text-right"
                >
                  <span className="inline-flex items-center justify-end gap-1.5 text-xs font-medium text-muted">
                    Siguiente proyecto
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </span>
                  <span className="mt-1.5 font-display text-lg font-semibold tracking-tight text-ink group-hover:text-accent">
                    {next.shortTitle}
                  </span>
                </Link>
              ) : (
                <Link
                  href="/#proyectos"
                  className="card-lift group flex flex-col rounded-2xl border border-line bg-paper p-5 sm:text-right"
                >
                  <span className="inline-flex items-center justify-end gap-1.5 text-xs font-medium text-muted">
                    Seguir explorando
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </span>
                  <span className="mt-1.5 font-display text-lg font-semibold tracking-tight text-ink group-hover:text-accent">
                    Todos los proyectos
                  </span>
                </Link>
              )}
            </div>
          </nav>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
