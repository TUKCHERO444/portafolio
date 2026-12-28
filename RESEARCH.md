# Investigación de referencias y decisiones de diseño — Portafolio César Guerrero

## Recomendación

Un portafolio **editorial, claro y orientado a evidencia**: una home que en los primeros segundos dice quién es César, qué construye y lleva a **6 demos funcionales**, más una página de caso por proyecto con rol, reto, decisiones, métricas, cuentas demo y enlaces a la vitrina. Fondo papel cálido + tinta + un solo acento azul cobalto; tipografía **Space Grotesk + DM Sans**; movimiento mínimo (solo hover y transiciones de 150–300 ms, respetando `prefers-reduced-motion`).

## Hallazgos que cambiaron el diseño

| Hallazgo | Quién lo hace | Cómo lo sé | Decisión para este sitio |
|---|---|---|---|
| Jerarquía recruiter-friendly: rol claro, proyectos primero, sobre mí después, contacto al final | Brittany Chiang, Leland Jansen | Documentado en análisis de portafolios 2026 (Cloudspress, Stockio) | Home: Hero → Proyectos → Laboratorio → Sobre mí/Experiencia → Contacto. El “sobre mí” va después de la evidencia. |
| Cada proyecto debe tener **dos rutas**: demo en vivo y código/fuente | Tania Rascia | Documentado en Colorlib 2026 | Cada tarjeta tiene “Abrir demo” y “Ver caso”; el caso enlaza la demo y la vitrina pública; el código privado se explica con claridad. |
| Pocos proyectos, bien contados: 3–5 caso/ tarjetas fuertes mejor que un muro de repos | Slategit, Cloudspress, Bunfolio | Documentado | 6 sistemas (los que tienen demo real) + 3 experimentos de laboratorio en una sección aparte y compacta. |
| La prueba convierte una afirmación en hecho verificable: enlaces vivos, capturas reales y números honestos | Bunfolio, Weekday | Documentado | Se usan capturas reales de las demos, cuentas demo visibles y métricas verificadas (pruebas, módulos, migraciones); nada de métricas inventadas. |
| Los portafolios que funcionan cargan rápido, sin pantallas de carga ni scroll-jacking | Stockio, Slategit | Documentado | Next.js estático (`output: export`), sin JS de animación pesado, imágenes con `loading="lazy"` salvo la portada, sin fuentes externas en runtime (next/font). |
| Las plantillas open-source modernas (Plinth, Nextfolio, Next.js dev portfolio) apuestan por un solo archivo de configuración, modo claro, casos estáticos, sitemap/OG y accesibilidad | Plinth, Nextfolio, asimcreative | README de los repositorios (GitHub) | Datos centralizados en `src/data/projects.ts`; una página de caso por proyecto con `generateStaticParams`, sitemap y robots estáticos. |
| Un portafolio mínimo necesita prueba real; el minimalismo sin evidencia parece inacabado | Sindre Sorhus / Stockio | Documentado | Aunque el diseño es limpio, se prioriza evidencia: demos, capturas, decisiones y sección de laboratorio. |

## Qué se tomó de las plantillas y qué se descartó

- **Plinth / Nextfolio / asimcreative**: estructura de datos tipada, páginas de caso estáticas, foco en accesibilidad, SEO y rendimiento. **Descartado**: temas oscuros por defecto, marquesinas animadas, paletas moradas genéricas y componentes shadcn innecesarios para un sitio de contenido.
- **Brittany Chiang / Lee Robinson / Emil Kowalski**: claridad de rol, curación, navegación directa y detalles de hover sobrios. **Descartado**: copiar su paleta o layout exacto; el objetivo es la jerarquía, no el clon.
- **Bruno Simon / portfolios 3D**: **descartados** para este perfil: el reclutador objetivo busca backend/full-stack y el 3D añadiría peso sin mejorar la evidencia.

## Sistema de diseño aplicado

Generado con `ui-ux-pro-max` (`--design-system --persist`) y adaptado por criterio editorial:

- **Tipografía**: Space Grotesk (títulos), DM Sans (texto). Escala fluida, `text-balance` en titulares.
- **Color**: papel `#F6F4EF`, tinta `#12141A`, azul cobalto `#2743E3` como único acento, tarjetas blancas `#FFFFFF`, líneas `#E3DFD5`, sección oscura `#10141C`. Se evita el morado “AI genérico”.
- **Espaciado**: base 4/8 px, contenedor máximo 1200 px, secciones 80–112 px en desktop.
- **Componentes**: header sticky con menú móvil accesible, hero con collage de capturas reales, tarjetas de proyecto con marcos tipo navegador, timeline de experiencia, tarjetas de decisión, métricas y galería.
- **Accesibilidad**: skip link, un solo `h1` por página, `aria-label` en iconos y enlaces externos, foco visible de 2 px con offset, contraste AA, `prefers-reduced-motion`, navegación por teclado y menú móvil con `aria-expanded`.
- **Motion**: solo transiciones de hover de 150–240 ms y `translateY(-4px)` en tarjetas; sin autoplay ni parallax.

## Referencias

- Cloudspress — 21 Best Developer Portfolio Examples to Study in 2026: https://www.cloudspress.com/21-best-developer-portfolio-examples-to-study-in-2026/
- Colorlib — 21 Best Developer & Software Engineer Portfolio Websites (2026): https://colorlib.com/wp/developer-portfolios/
- Stockio — 15 Portfolio Website Examples and Why They Work: https://stockio.com/blog/portfolio-website-examples
- Slategit — How to Structure a Developer Portfolio: https://slategit.com/blog/how-to-structure-a-developer-portfolio-page-layout
- Weekday — Developer Portfolio Guide 2026: https://www.weekday.works/post/developer-portfolio
- Plinth (GitHub): https://github.com/leigharriane/Plinth
- Nextfolio (GitHub): https://github.com/byma4n/next-folio
- asimcreative/nextjs-dev-portfolio (GitHub): https://github.com/asimcreative/nextjs-dev-portfolio
- Design system local: `design-system/cesar-guerrero-portfolio/MASTER.md`
