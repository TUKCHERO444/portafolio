import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Code2,
  Download,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Server,
  Sparkles,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ProjectCard } from "@/components/ProjectCard";
import { LAB_PROJECTS, PROJECTS, SITE } from "@/data/projects";

const techStrip = [
  "Laravel",
  "PHP",
  "React",
  "TypeScript",
  "Next.js",
  "MySQL",
  "Tailwind CSS",
  "Livewire",
  "Docker",
  "Python",
  "Node.js",
];

const skillGroups = [
  {
    title: "Backend",
    items: "PHP · Laravel · Python · Django · Java · Spring Boot · APIs REST · WebSockets",
  },
  {
    title: "Frontend",
    items: "React · TypeScript · Next.js · Tailwind CSS · Blade · Livewire · Alpine.js",
  },
  {
    title: "Datos e IA",
    items: "MySQL · PostgreSQL · Redis · scikit-learn · Pandas · MCP · Playwright",
  },
  {
    title: "Infraestructura",
    items: "Docker · VPS Linux · Nginx · Git/GitHub · CI/CD · despliegue y monitoreo",
  },
];

const experience = [
  {
    role: "Desarrollador de Software",
    company: "Corevia Holding · Inversiones Asenjo y Aragonez E.I.R.L.",
    sector: "Sector automotriz / lubricentros",
    period: "Ago 2026 – Dic 2026",
    details: [
      "Desarrollé e implementé un sistema web integral de gestión operativa (panel administrativo + web pública) para ventas, inventario de repuestos y atención al cliente.",
      "Integré un módulo predictivo para estimación de tiempos de servicio y flujo de trabajo en taller.",
      "Desplegué y mantuve la aplicación y sus servicios en un VPS con Docker.",
    ],
  },
  {
    role: "Coordinador de Proyectos",
    company: "Delgado Propiedades E.I.R.L.",
    sector: "Construcción y gestión inmobiliaria",
    period: "Feb 2026 – Jul 2026",
    details: [
      "Coordiné planificación, seguimiento y entrega de proyectos inmobiliarios y de construcción.",
      "Estructuré el seguimiento de tareas y el control documental para mejorar la trazabilidad entre áreas.",
    ],
  },
  {
    role: "Practicante de Desarrollo de Software",
    company: "Fava Perú E.I.R.L.",
    sector: "Telecomunicaciones",
    period: "Jul 2025 – Dic 2025",
    details: [
      "Participé en el desarrollo y mantenimiento de módulos web y gestión de bases de datos para información de clientes y operaciones comerciales.",
      "Implementé validaciones, consultas SQL y soporte técnico evolutivo sobre sistemas internos.",
    ],
  },
];

const proofPoints = [
  { icon: Layers, label: "6 demos públicas", detail: "Sistemas completos que puedes probar" },
  { icon: Code2, label: "Código privado", detail: "Revisión y walkthrough bajo solicitud" },
  { icon: Server, label: "Deploy real", detail: "VPS propio, Nginx, PHP-FPM y TLS" },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        {/* HERO */}
        <section className="relative overflow-hidden border-b border-line">
          <div className="pointer-events-none absolute inset-0 bg-hero-grid" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-[1200px] gap-14 px-5 pb-20 pt-12 sm:px-8 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-12 lg:pb-28 lg:pt-20">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-ink/80 shadow-sm">
                <span className="relative flex size-2">
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-600" />
                </span>
                Disponible para nuevos proyectos · Chiclayo, Perú
              </p>

              <h1 className="mt-6 font-display text-[2.65rem] font-semibold leading-[1.03] tracking-[-0.035em] text-ink sm:text-6xl xl:text-[4.15rem] text-balance">
                Construyo sistemas web que funcionan en{" "}
                <span className="text-accent">operación real.</span>
              </h1>

              <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted text-pretty">
                Soy <strong className="font-semibold text-ink">César Guerrero</strong>,
                desarrollador full-stack especializado en Laravel, React/TypeScript y
                Python. Diseño, pruebo y despliego productos completos: de la base de
                datos a la interfaz y la operación diaria.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="#proyectos"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-dark"
                >
                  Explorar proyectos
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <a
                  href={SITE.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink"
                >
                  <Download className="size-4" aria-hidden="true" />
                  Descargar CV
                </a>
                <div className="flex items-center gap-1 sm:ml-1">
                  <a
                    href={SITE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Perfil de GitHub de César Guerrero (se abre en una pestaña nueva)"
                    className="grid size-10 place-items-center rounded-lg border border-transparent text-muted transition-colors hover:border-line hover:bg-surface hover:text-ink"
                  >
                    <GithubIcon className="size-[18px]" aria-hidden="true" />
                  </a>
                  <a
                    href={SITE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Perfil de LinkedIn de César Guerrero (se abre en una pestaña nueva)"
                    className="grid size-10 place-items-center rounded-lg border border-transparent text-muted transition-colors hover:border-line hover:bg-surface hover:text-ink"
                  >
                    <LinkedinIcon className="size-[18px]" aria-hidden="true" />
                  </a>
                  <a
                    href={`mailto:${SITE.email}`}
                    aria-label="Enviar correo a César Guerrero"
                    className="grid size-10 place-items-center rounded-lg border border-transparent text-muted transition-colors hover:border-line hover:bg-surface hover:text-ink"
                  >
                    <Mail className="size-[18px]" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <dl className="mt-10 grid max-w-lg grid-cols-3 gap-5 border-t border-line pt-6">
                <div>
                  <dt className="sr-only">Demos públicas</dt>
                  <dd className="font-display text-3xl font-semibold tracking-tight text-ink">6</dd>
                  <p className="mt-1 text-xs leading-snug text-muted">demos públicas en vivo</p>
                </div>
                <div>
                  <dt className="sr-only">Pruebas automatizadas</dt>
                  <dd className="font-display text-3xl font-semibold tracking-tight text-ink">889</dd>
                  <p className="mt-1 text-xs leading-snug text-muted">pruebas automatizadas en 3 sistemas</p>
                </div>
                <div>
                  <dt className="sr-only">Experiencia</dt>
                  <dd className="font-display text-3xl font-semibold tracking-tight text-ink">1.5+</dd>
                  <p className="mt-1 text-xs leading-snug text-muted">años de experiencia profesional</p>
                </div>
              </dl>
            </div>

            {/* Visual compuesto con capturas reales */}
            <div className="relative mx-auto w-full max-w-[560px] pb-10 sm:pb-12 lg:max-w-none">
              <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-float">
                <div className="flex items-center gap-2 border-b border-line bg-surface px-4 py-3">
                  <span className="flex gap-1.5" aria-hidden="true">
                    <span className="size-2.5 rounded-full bg-line-strong" />
                    <span className="size-2.5 rounded-full bg-line-strong" />
                    <span className="size-2.5 rounded-full bg-line-strong" />
                  </span>
                  <span className="ml-2 hidden rounded-md bg-paper px-2.5 py-1 text-[11px] font-medium text-muted sm:block">
                    restaurante.bonifarmachiclayo.com
                  </span>
                  <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-emerald-soft px-2.5 py-1 text-[11px] font-semibold text-emerald-ink">
                    <span className="size-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
                    Demo en vivo
                  </span>
                </div>
                <img
                  src="/proyectos/restaurante/01-dashboard.png"
                  alt="Dashboard del sistema de restaurante: resumen operativo del día"
                  width={1440}
                  height={900}
                  className="aspect-[16/10] w-full object-cover object-top"
                  fetchPriority="high"
                />
              </div>

              <div className="absolute -bottom-1 -left-3 hidden w-52 overflow-hidden rounded-xl border border-line bg-surface p-2 shadow-float sm:block lg:-left-10 lg:w-60">
                <img
                  src="/proyectos/lingan-tienda/01-casa-matriz-home.png"
                  alt=""
                  width={1440}
                  height={900}
                  className="aspect-[16/10] w-full rounded-lg object-cover object-top"
                />
                <p className="px-1 pb-0.5 pt-2 text-[11px] font-semibold text-ink">
                  Lingan Tienda <span className="font-normal text-muted">· multi-tenant</span>
                </p>
              </div>

              <div className="absolute -right-2 -top-6 hidden w-44 overflow-hidden rounded-xl border border-line bg-surface p-2 shadow-float md:block lg:-right-8 lg:w-52">
                <img
                  src="/proyectos/carwash/01-dashboard.png"
                  alt=""
                  width={1440}
                  height={900}
                  className="aspect-[16/10] w-full rounded-lg object-cover object-top"
                />
                <p className="px-1 pb-0.5 pt-2 text-[11px] font-semibold text-ink">
                  Carwash <span className="font-normal text-muted">· IA operativa</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* TECH STRIP */}
        <div className="border-b border-line bg-surface">
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-6 gap-y-2 px-5 py-4 sm:px-8">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
              Stack principal
            </span>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm font-medium text-ink/75">
              {techStrip.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>
        </div>

        {/* PROJECTS */}
        <section id="proyectos" className="scroll-mt-24 py-20 sm:py-28">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  01 — Trabajo seleccionado
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08] text-balance">
                  Seis sistemas desplegados. Seis demos que puedes probar ahora.
                </h2>
              </div>
              <p className="max-w-sm text-[15px] leading-relaxed text-muted lg:pb-1">
                Cada proyecto tiene una demo pública con datos ficticios, una cuenta de
                prueba y un caso técnico con decisiones, stack y evidencia. El código
                fuente es privado y se muestra bajo solicitud.
              </p>
            </div>

            <div className="mt-12 grid gap-7 md:grid-cols-2 lg:gap-8">
              {PROJECTS.map((project, index) => (
                <ProjectCard key={project.slug} project={project} priority={index < 2} />
              ))}
            </div>

            <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-surface px-6 py-5 shadow-card sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <Code2 className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-muted">
                  <strong className="font-semibold text-ink">¿Buscas el código?</strong>{" "}
                  Los repositorios son privados. Puedo mostrarlo en una sesión guiada,
                  compartir un extracto o dar acceso temporal de solo lectura.
                </p>
              </div>
              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-line-strong bg-paper px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
              >
                <GithubIcon className="size-4" aria-hidden="true" />
                Ver GitHub
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* LAB */}
        <section className="border-y border-line bg-surface py-20 sm:py-24">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                02 — Laboratorio
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
                Sistemas, IA y datos fuera del back-office.
              </h2>
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">
                Proyectos técnicos que no tienen demo pública —por licencias, tamaño o
                porque corren en local— pero que muestran cómo abordo problemas nuevos.
              </p>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {LAB_PROJECTS.map((project) => (
                <article
                  key={project.title}
                  className="flex flex-col rounded-2xl border border-line bg-paper p-6"
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                    {project.kind}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted text-pretty">
                    {project.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-line bg-surface px-2 py-0.5 text-[11px] font-medium text-ink/75"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="mt-4 border-t border-line pt-4 text-xs font-medium leading-relaxed text-ink/70">
                    {project.evidence}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
              {proofPoints.map((item) => (
                <span key={item.label} className="inline-flex items-center gap-2">
                  <item.icon className="size-4 text-accent" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-ink">{item.label}:</strong>{" "}
                    {item.detail}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT + EXPERIENCE */}
        <section id="sobre-mi" className="scroll-mt-24 py-20 sm:py-28">
          <div className="mx-auto grid max-w-[1200px] gap-14 px-5 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                03 — Sobre mí
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl text-balance">
                Full-stack con foco en backend, datos y despliegue.
              </h2>
              <div className="prose-copy mt-5 max-w-[38rem] text-[15px] leading-relaxed text-muted">
                <p>
                  Soy egresado de <strong className="font-semibold text-ink">SENATI</strong>{" "}
                  (Ingeniería de Software con Inteligencia Artificial) con experiencia en
                  desarrollo full-stack, coordinación de proyectos y soporte a operaciones
                  comerciales en Chiclayo, Perú.
                </p>
                <p>
                  Construyo aplicaciones para negocios reales: farmacias, restaurantes,
                  lavaderos, gimnasios, e-commerce multi-tenant y CRM inmobiliario. Me
                  gusta entender el proceso antes de diseñar la base de datos, dejar las
                  reglas críticas en el servidor y validar cada flujo con pruebas y demos
                  funcionales.
                </p>
                <p>
                  También aplico IA en el proceso: modelos predictivos, analítica operativa
                  y herramientas MCP para flujos de trabajo con agentes.
                </p>
              </div>

              <div className="mt-9 grid gap-5 border-t border-line pt-7 sm:grid-cols-2">
                {skillGroups.map((group) => (
                  <div key={group.title}>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                      {group.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{group.items}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={SITE.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
                >
                  <Download className="size-4" aria-hidden="true" />
                  Ver CV completo
                </a>
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-muted transition-colors hover:text-ink"
                >
                  <LinkedinIcon className="size-4" aria-hidden="true" />
                  LinkedIn
                </a>
              </div>
            </div>

            <div id="experiencia" className="scroll-mt-28 space-y-6">
              <div className="rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8">
                <div className="flex items-center gap-2.5">
                  <Briefcase className="size-5 text-accent" aria-hidden="true" />
                  <h2 className="font-display text-xl font-semibold tracking-tight text-ink">
                    Experiencia
                  </h2>
                </div>
                <ol className="mt-6 space-y-7 border-l border-line pl-5">
                  {experience.map((job) => (
                    <li key={job.role + job.company} className="relative">
                      <span
                        className="absolute -left-[1.6rem] top-1.5 size-2.5 rounded-full border-2 border-surface bg-accent"
                        aria-hidden="true"
                      />
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                        {job.period}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-semibold leading-snug tracking-tight text-ink">
                        {job.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-ink/80">
                        {job.company}
                      </p>
                      <p className="text-xs text-muted">{job.sector}</p>
                      <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-muted">
                        {job.details.map((detail) => (
                          <li key={detail}>{detail}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8">
                <div className="flex items-center gap-2.5">
                  <GraduationCap className="size-5 text-accent" aria-hidden="true" />
                  <h2 className="font-display text-xl font-semibold tracking-tight text-ink">
                    Educación e idiomas
                  </h2>
                </div>
                <dl className="mt-5 space-y-4 text-sm">
                  <div>
                    <dt className="font-semibold text-ink">
                      Ingeniería de Software con Inteligencia Artificial
                    </dt>
                    <dd className="mt-0.5 text-muted">
                      Carrera técnica · SENATI · 2024 – 2026
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-ink">Idiomas</dt>
                    <dd className="mt-0.5 text-muted">
                      Español nativo · Inglés B1 (SISE)
                    </dd>
                  </div>
                  <div className="flex items-start gap-2 border-t border-line pt-4 text-muted">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>Chiclayo, Lambayeque, Perú · disponibilidad remota o híbrida</span>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contacto" className="scroll-mt-24 bg-night text-white">
          <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-24">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
              04 — Contacto
            </p>
            <div className="mt-4 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
              <div>
                <h2 className="max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08] text-balance">
                  ¿Tienes un sistema por construir o un equipo al que sumarme?
                </h2>
                <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/65">
                  Escríbeme y conversamos sobre el problema, el alcance y cómo puedo
                  aportar desde el backend, los datos y la experiencia de usuario.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${SITE.email}?subject=Contacto%20desde%20tu%20portafolio`}
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-accent-soft"
                  >
                    <Mail className="size-4" aria-hidden="true" />
                    Escribir un correo
                  </a>
                  <a
                    href={SITE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/60"
                  >
                    <LinkedinIcon className="size-4" aria-hidden="true" />
                    LinkedIn
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                  <a
                    href={SITE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/60"
                  >
                    <GithubIcon className="size-4" aria-hidden="true" />
                    GitHub
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-6">
                <div className="flex items-center gap-2">
                  <Sparkles className="size-4 text-white/70" aria-hidden="true" />
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70">
                    Qué puedes esperar
                  </h3>
                </div>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-white/75">
                  <li className="flex gap-2.5">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-white/50" aria-hidden="true" />
                    Respuesta en 24 h hábiles.
                  </li>
                  <li className="flex gap-2.5">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-white/50" aria-hidden="true" />
                    Demos funcionales y casos técnicos listos para revisar.
                  </li>
                  <li className="flex gap-2.5">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-white/50" aria-hidden="true" />
                    Código fuente privado: sesión guiada o extracto bajo solicitud.
                  </li>
                </ul>
                <div className="mt-5 border-t border-white/10 pt-4 text-sm">
                  <p className="text-white/45">Correo directo</p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="mt-1 inline-block font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
                  >
                    {SITE.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
