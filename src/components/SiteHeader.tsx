"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { SITE } from "@/data/projects";

const navItems = [
  { label: "Proyectos", href: "/#proyectos" },
  { label: "Sobre mí", href: "/#sobre-mi" },
  { label: "Experiencia", href: "/#experiencia" },
  { label: "Contacto", href: "/#contacto" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label="César Guerrero — inicio"
          onClick={() => setOpen(false)}
        >
          <span className="grid size-9 place-items-center rounded-lg bg-ink font-display text-sm font-bold tracking-tight text-white transition-colors group-hover:bg-accent">
            CG
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold tracking-tight">
              César Guerrero
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
              Full-Stack &amp; Backend
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Navegación principal"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3.5 py-2 text-sm font-medium text-muted transition-colors hover:bg-ink/5 hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={SITE.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent"
          >
            <Download className="size-4" aria-hidden="true" />
            Descargar CV
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-lg border border-line bg-surface text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="border-t border-line bg-paper px-5 pb-5 pt-3 lg:hidden"
        >
          <nav className="flex flex-col" aria-label="Navegación móvil">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-line/70 py-3.5 text-base font-medium text-ink"
              >
                {item.label}
                <ArrowUpRight className="size-4 text-muted" aria-hidden="true" />
              </Link>
            ))}
            <a
              href={SITE.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-ink px-4 py-3 text-sm font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              <Download className="size-4" aria-hidden="true" />
              Descargar CV
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
