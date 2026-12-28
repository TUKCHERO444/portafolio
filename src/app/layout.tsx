import type { Metadata } from "next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SITE } from "@/data/projects";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: "%s · César Guerrero",
  },
  description: SITE.description,
  keywords: [
    "César Guerrero",
    "desarrollador full-stack",
    "backend engineer",
    "Laravel",
    "PHP",
    "React",
    "TypeScript",
    "Next.js",
    "MySQL",
    "IA aplicada",
    "Chiclayo",
    "Perú",
  ],
  authors: [{ name: SITE.fullName }],
  creator: SITE.fullName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: SITE.url,
    siteName: SITE.title,
    title: SITE.title,
    description: SITE.description,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "César Guerrero — Full-Stack & Backend Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.fullName,
  alternateName: SITE.name,
  jobTitle: "Full-Stack & Backend Engineer",
  url: SITE.url,
  email: `mailto:${SITE.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chiclayo",
    addressCountry: "PE",
  },
  sameAs: [SITE.github, SITE.linkedin],
  knowsAbout: [
    "Laravel",
    "PHP",
    "React",
    "TypeScript",
    "Next.js",
    "MySQL",
    "PostgreSQL",
    "Docker",
    "Python",
    "Machine Learning",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        <a href="#main" className="skip-link">
          Saltar al contenido
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
