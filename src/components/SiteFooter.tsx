import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { SITE } from "@/data/projects";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-night text-white">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-semibold tracking-tight">
            César Guerrero
          </p>
          <p className="mt-1 text-sm text-white/60">
            Full-Stack &amp; Backend Engineer · Chiclayo, Perú (UTC-5)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-white/70">
          <Link href="/#proyectos" className="transition-colors hover:text-white">
            Proyectos
          </Link>
          <Link href="/#sobre-mi" className="transition-colors hover:text-white">
            Sobre mí
          </Link>
          <a
            href={`mailto:${SITE.email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <Mail className="size-4" aria-hidden="true" />
            Email
          </a>
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <GithubIcon className="size-4" aria-hidden="true" />
            GitHub
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <LinkedinIcon className="size-4" aria-hidden="true" />
            LinkedIn
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-5 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} César Guerrero. Todos los derechos reservados.</p>
          <p>Sitio estático en Next.js · Diseño y desarrollo propios</p>
        </div>
      </div>
    </footer>
  );
}
