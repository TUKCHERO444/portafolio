import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto flex min-h-[60vh] max-w-[1200px] flex-col items-start justify-center px-5 py-20 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          Error 404
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Esta página no existe.
        </h1>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
          El enlace puede haber cambiado. Vuelve al inicio para explorar los proyectos y
          sus demos.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Volver al inicio
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
