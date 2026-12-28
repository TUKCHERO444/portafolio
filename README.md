# Portafolio — César Guerrero

Portafolio personal de **César Guerrero**, desarrollador Full-Stack & Backend. Reúne seis sistemas desplegados con demos públicas, casos técnicos por proyecto y enlaces a las vitrinas en GitHub.

**Sitio en vivo:** https://portafolio.bonifarmachiclayo.com

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- Iconos: Lucide + SVG propios para marcas (GitHub / LinkedIn)
- Exportación estática (`output: "export"`) servida con Nginx
- Metadatos y SEO: Open Graph, sitemap, robots, JSON-LD `Person`

## Desarrollo local

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # genera ./out (sitio estático)
```

## Estructura

```text
src/
├─ app/
│  ├─ layout.tsx              # fuentes, metadatos, JSON-LD
│  ├─ page.tsx                # home: hero, proyectos, laboratorio, sobre mí, contacto
│  ├─ proyectos/[slug]/page.tsx  # caso de estudio (SSG)
│  ├─ sitemap.ts · robots.ts
│  └─ icon.svg
├─ components/                # header, footer, tarjeta de proyecto, iconos de marca
└─ data/projects.ts           # contenido tipado de los 6 casos + laboratorio
public/
├─ proyectos/<slug>/          # capturas reales de las demos
├─ cv/Cesar-Guerrero-CV.pdf
└─ og.png                     # imagen Open Graph 1200×630
design-system/                # sistema de diseño generado con ui-ux-pro-max
RESEARCH.md                   # investigación de referencias y decisiones de diseño
```

## Proyectos enlazados

| Proyecto | Demo | Vitrina |
|---|---|---|
| Botica | https://botica.bonifarmachiclayo.com | https://github.com/TUKCHERO444/botica-showcase |
| Restaurante | https://restaurante.bonifarmachiclayo.com | https://github.com/TUKCHERO444/restaurante-showcase |
| Lingan Tienda | https://tienda.bonifarmachiclayo.com · https://demo.tienda.bonifarmachiclayo.com | https://github.com/TUKCHERO444/lingan-tienda-showcase |
| Carwash & Lubricentro | https://carwash.bonifarmachiclayo.com | https://github.com/TUKCHERO444/carwash-showcase |
| Sistema Gym | https://gym.bonifarmachiclayo.com | https://github.com/TUKCHERO444/sistema-gym-showcase |
| CRM Inmobiliario | https://crm.bonifarmachiclayo.com | https://github.com/TUKCHERO444/crmdelgado-showcase |

El código fuente de los sistemas es privado; cada demo tiene cuentas de prueba ficticias y reinicio diario.

## Deploy

El sitio se exporta a estático (`out/`) y se publica en el VPS con Nginx:

```bash
npm run build
# subir out/ a /var/www/portafolio y recargar nginx
```

## Notas

- Las cuentas demo, URLs y capturas de cada caso están centralizadas en `src/data/projects.ts`.
- Para actualizar un caso: editar `src/data/projects.ts` y volver a compilar.
- Los proyectos de laboratorio (CTB Port, Nexus Blender Bridge, Barrio Jeffrey) aparecen sin demo pública; su código es privado y se muestra bajo solicitud.
