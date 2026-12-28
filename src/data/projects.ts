export type DemoAccount = {
  role: string;
  user: string;
  pass: string;
  note?: string;
};

export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
};

export type Decision = {
  title: string;
  text: string;
};

export type Metric = {
  value: string;
  label: string;
};

export type DemoLink = {
  label: string;
  url: string;
};

export type Project = {
  slug: string;
  order: number;
  title: string;
  shortTitle: string;
  category: string;
  year: string;
  role: string;
  tagline: string;
  summary: string;
  demoLabel: string;
  demoUrl: string;
  demoLinks?: DemoLink[];
  showcaseUrl: string;
  stack: string[];
  cover: string;
  coverAlt: string;
  challenge: string[];
  built: string[];
  decisions: Decision[];
  metrics: Metric[];
  demoAccounts: DemoAccount[];
  demoNote: string;
  gallery: GalleryImage[];
};

export const SITE = {
  name: "César Guerrero",
  fullName: "César Alonso Guerrero Lingán",
  role: "Full-Stack & Backend Engineer",
  focus: "IA aplicada",
  location: "Chiclayo, Perú",
  email: "fraxxo36@gmail.com",
  github: "https://github.com/TUKCHERO444",
  linkedin:
    "https://www.linkedin.com/in/c%C3%A9sar-alonso-guerrero-ling%C3%A1n-a07a81458",
  cv: "/cv/Cesar-Guerrero-CV.pdf",
  url: "https://portafolio.bonifarmachiclayo.com",
  title: "César Guerrero — Full-Stack & Backend Engineer",
  description:
    "Portafolio de César Guerrero: sistemas web completos con Laravel, React/TypeScript, PHP y MySQL. Seis demos públicas, casos técnicos y código privado disponible bajo solicitud.",
};

export const PROJECTS: Project[] = [
  {
    slug: "botica",
    order: 1,
    title: "Botica — Gestión farmacéutica con lotes FEFO",
    shortTitle: "Botica",
    category: "Full-stack · Salud",
    year: "2026",
    role: "Desarrollador Full-Stack",
    tagline:
      "Tienda pública y panel administrativo para farmacias, con inventario por lotes FEFO y venta fraccionada.",
    summary:
      "Sistema de gestión farmacéutica con tienda pública, panel administrativo SPA, control de lotes y vencimientos (FEFO), venta por unidades o fracciones, caja, compras y reportes.",
    demoLabel: "Abrir demo de Botica",
    demoUrl: "https://botica.bonifarmachiclayo.com/",
    showcaseUrl: "https://github.com/TUKCHERO444/botica-showcase",
    stack: [
      "Laravel 12",
      "PHP 8.2",
      "MySQL 8",
      "Blade",
      "Tailwind CSS 4",
      "Vite 7",
      "Chart.js",
      "DomPDF",
    ],
    cover: "/proyectos/botica/03-dashboard.png",
    coverAlt: "Dashboard administrativo de Botica con indicadores de ventas, stock y lotes",
    challenge: [
      "Una botica no vende solo cajas: vende unidades, tabletas o mililitros de presentaciones que ingresan por lotes con vencimientos distintos. El sistema debía controlar stock real por lote, evitar vender lo que vence primero y mantener trazabilidad de cada ajuste.",
      "Al mismo tiempo, el negocio necesitaba una tienda pública atractiva y un panel administrativo ágil para ventas, compras, caja y reportes sin duplicar reglas de negocio.",
    ],
    built: [
      "Tienda pública con catálogo, combos, carrito-cotización, perfil de cliente y contenido de portada editable.",
      "Inventario farmacéutico por lotes: vencimientos, capas de recepción, transferencias y bajas auditadas con salida FEFO.",
      "Venta fraccionada con equivalencias entre caja, tableta y unidad base (hasta tres decimales) y validación de stock.",
      "Módulos de compras, proveedores, ventas, atenciones, caja, kardex, auditoría y reportes PDF con gráficos.",
      "Roles y permisos por módulo con Spatie Laravel Permission y acciones sensibles registradas.",
    ],
    decisions: [
      {
        title: "Inventario por capas y salida FEFO",
        text: "Cada ingreso conserva costo, vencimiento y cantidad disponible; las salidas consumen primero el lote más próximo a vencer y dejan rastro en el kardex.",
      },
      {
        title: "Venta fraccionada con equivalencias",
        text: "La presentación se convierte a unidad base con decimales controlados y validaciones de stock por presentación antes de confirmar la venta.",
      },
      {
        title: "Panel SPA sobre Laravel",
        text: "La experiencia de aplicación se construye con Blade, Tailwind y módulos JavaScript/ES Modules, sin duplicar la capa de negocio del backend.",
      },
      {
        title: "Operaciones críticas blindadas",
        text: "Las ventas confirmadas no se editan ni eliminan; ajustes y bajas quedan auditados y los permisos se evalúan por módulo.",
      },
    ],
    metrics: [
      { value: "395", label: "pruebas PHPUnit en verde" },
      { value: "2 616", label: "aserciones verificadas" },
      { value: "16", label: "vistas del panel verificadas" },
      { value: "FEFO", label: "gestión de lotes y vencimientos" },
    ],
    demoAccounts: [
      { role: "Administrador", user: "admin@sistema.com", pass: "admin123" },
      { role: "Vendedor", user: "vendedor@sistema.com", pass: "vendedor123" },
    ],
    demoNote:
      "Demo con datos ficticios, imágenes ilustrativas y reinicio automático diario. SUNAT, RENIEC y WhatsApp no consumen servicios reales.",
    gallery: [
      {
        src: "/proyectos/botica/01-tienda-publica.png",
        alt: "Tienda pública de Botica con banners, promociones y categorías",
        caption: "Tienda pública con contenido editable desde el panel",
      },
      {
        src: "/proyectos/botica/02-catalogo-productos.png",
        alt: "Catálogo de productos de Botica con filtros por categoría, marca y precio",
        caption: "Catálogo con filtros, precios por presentación y stock",
      },
      {
        src: "/proyectos/botica/04-admin-productos.png",
        alt: "Listado administrativo de productos de Botica",
        caption: "Gestión de productos, presentaciones y stock",
      },
      {
        src: "/proyectos/botica/05-admin-ventas.png",
        alt: "Módulo de ventas del panel de Botica",
        caption: "Ventas, comprobantes y caja en el panel administrativo",
      },
    ],
  },
  {
    slug: "restaurante",
    order: 2,
    title: "Restaurante — POS, cocina y salón en tiempo real",
    shortTitle: "Sistema de Restaurante",
    category: "Full-stack · Tiempo real",
    year: "2026",
    role: "Desarrollador Full-Stack",
    tagline:
      "POS, KDS con WebSockets, mapa de salón, reservas e inventario en una arquitectura React + Laravel API.",
    summary:
      "Aplicación desacoplada para operar un restaurante de punta a punta: pedidos, cocina en tiempo real, mesas y salón, reservas, caja, inventario por lotes, recetas con food cost y auditoría.",
    demoLabel: "Abrir demo de Restaurante",
    demoUrl: "https://restaurante.bonifarmachiclayo.com/",
    showcaseUrl: "https://github.com/TUKCHERO444/restaurante-showcase",
    stack: [
      "React 19",
      "TypeScript",
      "Vite 8",
      "Laravel 12",
      "Reverb (WebSockets)",
      "MySQL",
      "Playwright",
    ],
    cover: "/proyectos/restaurante/01-dashboard.png",
    coverAlt: "Dashboard de operación del sistema de restaurante",
    challenge: [
      "El servicio de un restaurante ocurre en paralelo: mozos tomando pedidos, cocina preparando comandas, caja cobrando y salón gestionando mesas y reservas. Cualquier desfase entre esos actores se traduce en errores de cobro o platos fríos.",
      "El reto fue construir un POS rápido y comprensible en terminales táctiles y móviles, con estados que se sincronizan en tiempo real y reglas de negocio consistentes en el servidor.",
    ],
    built: [
      "POS con toma de pedidos, cuentas, precuenta, cobro, despacho directo y flujo de caja.",
      "KDS (pantalla de cocina) que se actualiza mediante Laravel Reverb (WebSockets) con respaldo por sondeo.",
      "Salón por pisos, áreas y mesas: diseño visual con zoom/encaje, unión y separación de mesas y estados por color.",
      "Reservas con calendario, disponibilidad, recepción y cierre; documentos DNI/RUC opcionales.",
      "Inventario y compras por lotes, conteos ciegos por almacén, recetas con costo y food cost en vivo, y auditoría.",
    ],
    decisions: [
      {
        title: "Frontend y backend desacoplados",
        text: "El frontend consume exclusivamente la API REST en /api/v1; cada parte se instala, prueba y despliega por separado.",
      },
      {
        title: "Tiempo real con Reverb",
        text: "Eventos de pedidos y líneas se emiten tras confirmar la transacción, de modo que KDS y POS reflejan cambios sin recargar.",
      },
      {
        title: "Reglas de negocio en el servidor",
        text: "Validaciones de cobro, stock, disponibilidad, unión de mesas y cierre de caja viven en el backend, fuera del cliente.",
      },
      {
        title: "QA visual automatizado",
        text: "Playwright recorre 4 viewports × 10 estados con snapshots estructurales, detección de overflow, textos mínimos y controles táctiles de al menos 44 px.",
      },
    ],
    metrics: [
      { value: "208", label: "pruebas backend en verde" },
      { value: "4 067", label: "aserciones verificadas" },
      { value: "4", label: "viewports de QA visual" },
      { value: "WS", label: "cocina sincronizada con Reverb" },
    ],
    demoAccounts: [
      { role: "Administrador", user: "admin@demo.restaurante", pass: "demo1234" },
      { role: "Cajero", user: "cajero@demo.restaurante", pass: "demo1234" },
      { role: "Mozo", user: "mozo@demo.restaurante", pass: "demo1234" },
      { role: "Cocina", user: "cocina@demo.restaurante", pass: "demo1234" },
    ],
    demoNote:
      "Usa datos ficticios y reinicio automático diario. Abre dos ventanas con mozo y cocina para ver la sincronización en vivo.",
    gallery: [
      {
        src: "/proyectos/restaurante/02-pos-mapa.png",
        alt: "Mapa de mesas del POS de restaurante con estados libre, reserva y ocupada",
        caption: "POS: mapa de salón operable por piso y área",
      },
      {
        src: "/proyectos/restaurante/03-cocina-kds.png",
        alt: "Pantalla de cocina KDS del sistema de restaurante",
        caption: "KDS: comandas actualizadas en tiempo real",
      },
      {
        src: "/proyectos/restaurante/04-salon.png",
        alt: "Diseño visual del salón del restaurante con mesas y zonas",
        caption: "Salón: pisos, áreas y unión de mesas",
      },
      {
        src: "/proyectos/restaurante/05-reservas.png",
        alt: "Agenda de reservas del restaurante",
        caption: "Reservas: calendario, recepción y disponibilidad",
      },
      {
        src: "/proyectos/restaurante/06-caja.png",
        alt: "Pantalla de cierre de caja del restaurante",
        caption: "Caja: sesiones, arqueo y cierre",
      },
      {
        src: "/proyectos/restaurante/07-movil-cocina.png",
        alt: "Vista móvil de la pantalla de cocina en 390 por 844",
        caption: "Cocina en móvil (390 × 844)",
      },
    ],
  },
  {
    slug: "lingan-tienda",
    order: 3,
    title: "Lingan Tienda — E-commerce multi-tenant",
    shortTitle: "Lingan Tienda",
    category: "E-commerce · Multi-tenant",
    year: "2026",
    role: "Arquitectura y desarrollo Full-Stack",
    tagline:
      "Casa matriz y tiendas revendedoras en una sola plataforma: mismo código, distinto dominio, catálogo, precios y branding.",
    summary:
      "Plataforma de e-commerce multi-instancia en Laravel 13: resolución de tenant por host, catálogo central con publicaciones por tienda, stock y kardex, cupos, pedidos, facturación SUNAT y panel Livewire.",
    demoLabel: "Abrir tienda casa matriz",
    demoUrl: "https://tienda.bonifarmachiclayo.com/",
    demoLinks: [
      { label: "Casa matriz", url: "https://tienda.bonifarmachiclayo.com/" },
      {
        label: "Tienda revendedora",
        url: "https://demo.tienda.bonifarmachiclayo.com/",
      },
    ],
    showcaseUrl: "https://github.com/TUKCHERO444/lingan-tienda-showcase",
    stack: [
      "Laravel 13",
      "PHP 8.4",
      "Livewire 4",
      "Alpine.js",
      "Tailwind CSS 4",
      "MySQL 8",
      "Greenter",
      "Fortify",
    ],
    cover: "/proyectos/lingan-tienda/01-casa-matriz-home.png",
    coverAlt: "Home editorial de Lingan Tienda con colección de polos y navegación por categorías",
    challenge: [
      "El negocio necesitaba vender a través de una casa matriz y de revendedores independientes sin duplicar el catálogo ni el código. Cada tienda debía tener su dominio, su nombre, sus colores, su selección de productos y sus propios precios dentro de un rango autorizado.",
      "A la vez, el stock, los cupos y los pedidos tenían que permanecer consistentes entre todas las tiendas y auditables por la casa matriz.",
    ],
    built: [
      "Multi-tenancy por host: resolución dominio → tienda con caché y TenantContext, scopes globales y roles/permisos por tenant.",
      "Catálogo central con categorías, marcas, productos, variantes e imágenes; publicaciones por tienda con rango de precios, destacados y overrides de contenido.",
      "Storefront SSR: home editorial, catálogo con filtros, búsqueda, ofertas, ficha de producto, carrito persistente y checkout.",
      "Stock por variante con almacenes, kardex inmutable, proveedores, ingresos con recepción parcial y cupos con reservas TTL.",
      "Panel Livewire con catálogo, publicaciones, inventario, cupos, pedidos, clientes, reportes, branding, tiendas, usuarios, roles y facturación SUNAT.",
    ],
    decisions: [
      {
        title: "Un catálogo, muchas tiendas",
        text: "Los productos viven una sola vez en la casa matriz; cada tienda tiene su publicación con precio de venta, rango permitido, destacados y visibilidad por categoría.",
      },
      {
        title: "Aislamiento por tenant",
        text: "Contexto de tenant por petición, scope global en modelos, permisos por equipo y cookie de sesión host-only para que cada subdominio sea independiente.",
      },
      {
        title: "Cupos como libro de movimientos",
        text: "Techos de casa matriz, cupo operativo del revendedor, reservas con vencimiento y consumo quedan registrados y conciliados con el stock.",
      },
      {
        title: "Monolito modular y documentado",
        text: "Módulos de dominio independientes (Catálogo, Carrito, Pedidos, Inventario, Cupos, Clientes, Facturación, Reportes, Plataforma) con 15 documentos técnicos y CI configurado.",
      },
    ],
    metrics: [
      { value: "2", label: "tiendas reales por dominio" },
      { value: "11", label: "módulos de dominio" },
      { value: "61", label: "migraciones de base de datos" },
      { value: "17", label: "páginas del panel verificadas" },
    ],
    demoAccounts: [
      {
        role: "Administrador casa matriz",
        user: "admin@lingan.demo",
        pass: "DemoLingan#2026!",
        note: "Entra en tienda.bonifarmachiclayo.com",
      },
      {
        role: "Administrador revendedor",
        user: "demo@lingan.demo",
        pass: "demo1234",
        note: "Entra en demo.tienda.bonifarmachiclayo.com",
      },
    ],
    demoNote:
      "Las dos URLs sirven el mismo código con tenants distintos: cambia el logo, los colores, el catálogo y los precios. Imágenes ilustrativas; SUNAT, Cloudinary, Google y pagos están en modo demo.",
    gallery: [
      {
        src: "/proyectos/lingan-tienda/04-tienda-revendedor.png",
        alt: "Home de la tienda revendedora Demo Store con identidad visual distinta",
        caption: "Tienda revendedora: mismo código, otra identidad y catálogo",
      },
      {
        src: "/proyectos/lingan-tienda/02-catalogo.png",
        alt: "Catálogo de Lingan Tienda con filtros y grilla de productos",
        caption: "Catálogo con filtros por categoría, marca, talla y color",
      },
      {
        src: "/proyectos/lingan-tienda/03-producto.png",
        alt: "Ficha de producto Polo Pima Essential en Lingan Tienda",
        caption: "Ficha de producto con variantes y compra",
      },
      {
        src: "/proyectos/lingan-tienda/05-admin-dashboard.png",
        alt: "Dashboard del panel administrativo de Lingan Tienda",
        caption: "Panel administrativo: dashboard y contexto del tenant",
      },
      {
        src: "/proyectos/lingan-tienda/06-admin-productos.png",
        alt: "Listado de productos del panel administrativo",
        caption: "Gestión de catálogo y publicaciones",
      },
      {
        src: "/proyectos/lingan-tienda/07-admin-reportes.png",
        alt: "Reportes del panel administrativo de Lingan Tienda",
        caption: "Reportes de ventas, margen e inventario",
      },
      {
        src: "/proyectos/lingan-tienda/08-admin-tiendas.png",
        alt: "Gestión de tiendas (tenants) en Lingan Tienda",
        caption: "Administración de tiendas y dominios",
      },
    ],
  },
  {
    slug: "carwash",
    order: 4,
    title: "Carwash & Lubricentro — POS y gestión operativa",
    shortTitle: "Carwash & Lubricentro",
    category: "Full-stack · IA operativa",
    year: "2026",
    role: "Desarrollador Full-Stack",
    tagline:
      "Ventas, caja, inventario, lavados, cambio de aceite y tienda pública, con un módulo de IA operativa para ETA y demanda.",
    summary:
      "Sistema de punto de venta y gestión integral para lavaderos y lubricentros: operación diaria completa, auditoría, kardex, tienda pública y analítica operativa integrada en Laravel.",
    demoLabel: "Abrir demo de Carwash",
    demoUrl: "https://carwash.bonifarmachiclayo.com/",
    showcaseUrl: "https://github.com/TUKCHERO444/carwash-showcase",
    stack: [
      "Laravel 12",
      "PHP 8.2",
      "Blade",
      "Tailwind CSS 4",
      "PostgreSQL / SQLite",
      "Docker",
      "PHPUnit",
      "Vitest",
    ],
    cover: "/proyectos/carwash/01-dashboard.png",
    coverAlt: "Dashboard de Carwash Demo con ingresos, ventas, métodos de pago y gráficos",
    challenge: [
      "Un lavadero y lubricentro suele operar con cuadernos y hojas de cálculo: ventas de servicios y productos, cambios de aceite, inventario de repuestos, caja por turnos y personal que rota. Todo debe cuadrar al cierre del día.",
      "Además, el negocio quería convertir sus propios datos en decisiones: cuánto tarda una atención, cuánta demanda habrá la próxima semana y cuántos trabajadores programar.",
    ],
    built: [
      "Ventas y POS: servicios y productos, métodos de pago, ticket imprimible, devoluciones y anulaciones.",
      "Caja por sesiones: apertura, arqueo, egresos, conciliación e historial; bloqueo de operaciones sin caja activa.",
      "Inventario con stock por almacén, kardex, ajustes, proveedores, órdenes de compra y recepción.",
      "Operación de servicios: tipos de vehículo, lavados pendientes, cambio de aceite, historial y frecuencia del cliente.",
      "Tienda pública con catálogo, carrito, pedidos por WhatsApp, panel de cliente y autocompletado de DNI/placa.",
      "Módulo de IA operativa: ETA por atención, pronóstico de demanda a 7 días y dotación recomendada por día.",
    ],
    decisions: [
      {
        title: "Kardex append-only",
        text: "Cada movimiento de inventario se registra como un nuevo asiento auditable, lo que permite reconstruir saldos sin perder historial.",
      },
      {
        title: "Integraciones que degradan con gracia",
        text: "DNI/placa y Cloudinary son opcionales: si la API o el token no responden, los formularios siguen funcionando sin autocompletado.",
      },
      {
        title: "IA operativa dentro de Laravel",
        text: "Modelos propios de regresión y pronóstico (ETA, demanda a 7 días y dotación) con error medido y visible, sin microservicios externos.",
      },
      {
        title: "Calidad y despliegue reproducibles",
        text: "Pruebas de propiedades en frontend (Vitest + fast-check), suite PHPUnit con APIs simuladas, Dockerfile y guía de PostgreSQL.",
      },
    ],
    metrics: [
      { value: "216", label: "archivos de prueba PHPUnit" },
      { value: "ETA", label: "estimación por atención" },
      { value: "7 días", label: "pronóstico de demanda" },
      { value: "Docker", label: "despliegue reproducible" },
    ],
    demoAccounts: [
      { role: "Administrador", user: "admin@demo.local", pass: "Acceso#Lubricentro2026!" },
    ],
    demoNote:
      "Por privacidad del cliente la demo usa la marca genérica Carwash Demo, contacto ficticio y datos simulados con reinicio diario.",
    gallery: [
      {
        src: "/proyectos/carwash/02-tienda-publica.png",
        alt: "Tienda pública de Carwash Demo con hero, categorías y servicios",
        caption: "Tienda pública editable: servicios, productos y carrito",
      },
      {
        src: "/proyectos/carwash/06-ia-operativa.png",
        alt: "Panel de IA operativa del sistema Carwash",
        caption: "IA operativa: ETA, pronóstico y dotación",
      },
      {
        src: "/proyectos/carwash/03-servicios.png",
        alt: "Listado de servicios y precios del panel de Carwash",
        caption: "Servicios, precios y tipos de vehículo",
      },
      {
        src: "/proyectos/carwash/04-lavados-pendientes.png",
        alt: "Bandeja de lavados pendientes del panel de Carwash",
        caption: "Lavados pendientes y flujo operativo",
      },
      {
        src: "/proyectos/carwash/05-caja.png",
        alt: "Pantalla de caja general y movimientos de Carwash",
        caption: "Caja general, arqueos y movimientos",
      },
      {
        src: "/proyectos/carwash/07-reportes.png",
        alt: "Reportes del panel de Carwash",
        caption: "Reportes filtrables y exportables",
      },
      {
        src: "/proyectos/carwash/08-movil.png",
        alt: "Panel de Carwash en vista móvil",
        caption: "Panel responsive para operación en móvil",
      },
    ],
  },
  {
    slug: "sistema-gym",
    order: 5,
    title: "Sistema Gym — CRM y POS para gimnasios",
    shortTitle: "Sistema Gym",
    category: "Full-stack · SaaS",
    year: "2026",
    role: "Desarrollador Full-Stack",
    tagline:
      "Web pública con captación de leads, membresías, asistencias QR, TPV, caja, inventario y comprobantes SUNAT.",
    summary:
      "CRM/POS para gimnasios y negocios deportivos: sitio público editable, gestión de clientes y membresías, control de asistencias por QR, ventas, inventario, caja, facturación electrónica y reportes.",
    demoLabel: "Abrir demo de Sistema Gym",
    demoUrl: "https://gym.bonifarmachiclayo.com/",
    showcaseUrl: "https://github.com/TUKCHERO444/sistema-gym-showcase",
    stack: [
      "Laravel 12",
      "PHP 8.2",
      "Blade",
      "Tailwind CSS 4",
      "MySQL 8",
      "Greenter (SUNAT)",
      "Chart.js",
      "DomPDF",
    ],
    cover: "/proyectos/sistema-gym/01-dashboard.png",
    coverAlt: "Panel de estadísticas de Sistema Gym con KPIs y gráficos",
    challenge: [
      "Un gimnasio necesita captar leads desde su web, convertirlos en socios, cobrar membresías y servicios, controlar quién asiste, vender suplementos y emitir comprobantes electrónicos válidos ante SUNAT.",
      "Todo eso suele estar repartido entre planillas, cuadernos y sistemas separados; el objetivo fue unificarlo en un panel y una web pública que el administrador puede mantener sin tocar código.",
    ],
    built: [
      "Web pública editable: portada, planes, nosotros, productos, testimonios, FAQ, formulario de leads y políticas.",
      "Clientes, membresías y mensualidades con vencimientos, renovaciones y estados; historial por cliente.",
      "Asistencias con check-in por QR y control de vencimientos.",
      "Ventas/TPV, productos, marcas, categorías, proveedores, compras e inventario.",
      "Caja por sesiones con movimientos, arqueo y estadísticas; comprobantes electrónicos SUNAT con Greenter (XML, CDR, envío y consulta).",
      "Recordatorios por WhatsApp con plantillas, reportes PDF y auditoría de acciones.",
    ],
    decisions: [
      {
        title: "Servicios de dominio",
        text: "Cobros, compras, asistencias y caja viven en servicios dedicados (CobroService, CompraService, CajaEstadisticaService, GreenterService) en lugar de controladores inflados.",
      },
      {
        title: "Facturación electrónica configurable",
        text: "Greenter con transporte SOAP o API GRE, modo solo XML/sandbox y series configurables; sin credenciales reales la app degrada de forma controlada.",
      },
      {
        title: "QR y WhatsApp en el flujo diario",
        text: "Check-in por token QR para asistencias y recordatorios de vencimiento con plantillas editables generadas desde el panel.",
      },
      {
        title: "Auditoría y permisos",
        text: "Roles separados para administrador y vendedor, con registro de cambios en entidades críticas.",
      },
    ],
    metrics: [
      { value: "286", label: "pruebas en verde" },
      { value: "1 709", label: "aserciones verificadas" },
      { value: "QR", label: "check-in de asistencias" },
      { value: "SUNAT", label: "comprobantes con Greenter" },
    ],
    demoAccounts: [
      { role: "Administrador", user: "admin@sistema.gym", pass: "admin123" },
      { role: "Vendedor", user: "vendedor@sistema.gym", pass: "vendedor123" },
    ],
    demoNote:
      "Demo con datos ficticios y reinicio diario. La emisión SUNAT está desactivada/modo prueba; WhatsApp y consultas DNI/RUC no usan credenciales reales.",
    gallery: [
      {
        src: "/proyectos/sistema-gym/07-web-publica.jpg",
        alt: "Portada de la web pública de Gym Pro con hero oscuro y llamada a la acción",
        caption: "Web pública editable con captación de leads",
      },
      {
        src: "/proyectos/sistema-gym/02-productos.png",
        alt: "Módulo de productos e inventario de Sistema Gym",
        caption: "Productos, stock y categorías",
      },
      {
        src: "/proyectos/sistema-gym/03-ventas.png",
        alt: "Historial de ventas de Sistema Gym",
        caption: "Ventas, TPV y comprobantes",
      },
      {
        src: "/proyectos/sistema-gym/04-mensualidades.png",
        alt: "Listado de mensualidades y membresías de Sistema Gym",
        caption: "Membresías, vencimientos y renovaciones",
      },
      {
        src: "/proyectos/sistema-gym/05-servicios-clientes.png",
        alt: "Servicios asignados a clientes en Sistema Gym",
        caption: "Servicios por cliente y seguimiento",
      },
      {
        src: "/proyectos/sistema-gym/06-movil.png",
        alt: "Dashboard de Sistema Gym en vista móvil",
        caption: "Dashboard responsive",
      },
    ],
  },
  {
    slug: "crm-inmobiliario",
    order: 6,
    title: "CRM Inmobiliario — Clientes, lotes y ventas",
    shortTitle: "CRM Inmobiliario",
    category: "Backend · PHP clásico",
    year: "2026",
    role: "Análisis, backend y frontend",
    tagline:
      "CRM web en PHP y MySQL con MVC propio: clientes, lotes, ventas, seguimientos y dashboard operativo.",
    summary:
      "Aplicación web para gestionar la operación comercial de una inmobiliaria: prospectos y clientes, inventario de lotes, ventas con financiamiento o contado, seguimientos con próximas acciones y panel de control.",
    demoLabel: "Abrir demo de CRM Inmobiliario",
    demoUrl: "https://crm.bonifarmachiclayo.com/",
    showcaseUrl: "https://github.com/TUKCHERO444/crmdelgado-showcase",
    stack: ["PHP 8.2", "MySQL 8", "PDO", "MVC propio", "JavaScript", "Nginx"],
    cover: "/proyectos/crm-inmobiliario/02-dashboard.png",
    coverAlt: "Dashboard oscuro del CRM Inmobiliario con KPIs, actividad reciente y tareas pendientes",
    challenge: [
      "La venta de lotes y departamentos exige seguimiento constante: cada cliente tiene presupuesto, interés, origen y próximas acciones; cada lote cambia de estado cuando se vende y cada venta debe reflejarse en el inventario y en la caja.",
      "Este proyecto explora ese flujo con un CRM construido desde cero en PHP y MySQL, sin framework, para demostrar fundamentos de arquitectura MVC, PDO y reglas de negocio en el servidor.",
    ],
    built: [
      "Dashboard con KPIs (clientes, valor vendido, lotes vendidos/disponibles), actividad reciente y tareas pendientes.",
      "Clientes: alta, edición y detalle con DNI, contacto, origen, presupuesto, tipo de compra, interés, observación y estado.",
      "Lotes: inventario por proyecto con ubicación, manzana, número, área, precio, moneda y estado; disponibles para venta.",
      "Ventas: asociación cliente–lote, contado o financiado, cuota inicial y asesor; valida disponibilidad y libera el lote al anular.",
      "Seguimientos por cliente con tipo de contacto, comentario, próxima acción y fecha; usuarios con sesiones y roles.",
    ],
    decisions: [
      {
        title: "MVC propio sin dependencias",
        text: "Router frontal, controladores, modelos con PDO y vistas separadas; sin Composer ni framework, para dominar el ciclo completo de una petición.",
      },
      {
        title: "Reglas de negocio en servidor",
        text: "El lote debe seguir disponible para venderse, la cuota inicial no puede superar el monto total y anular una venta devuelve el lote a estado activo.",
      },
      {
        title: "Validación en dos capas",
        text: "Validaciones en JavaScript (DNI, correo, buscadores dinámicos de clientes y lotes) replicadas en el servidor.",
      },
      {
        title: "Demo aislada y sanitizada",
        text: "La demo pública usa la marca genérica CRM Inmobiliario Demo, datos ficticios, bloqueo de directorios internos y sesiones PHP seguras.",
      },
    ],
    metrics: [
      { value: "5", label: "módulos funcionales" },
      { value: "3", label: "roles de usuario" },
      { value: "MVC", label: "arquitectura propia en PHP" },
      { value: "PDO", label: "consultas preparadas" },
    ],
    demoAccounts: [
      { role: "Administrador", user: "admin", pass: "admin123" },
      { role: "Asesor", user: "asesor1", pass: "asesor123" },
      { role: "Vendedor", user: "vendedor1", pass: "vendedor123" },
    ],
    demoNote:
      "Proyecto en etapa inicial, anonimizado como CRM Inmobiliario Demo. Datos ficticios y reinicio diario; el acceso es usuario + contraseña (no correo).",
    gallery: [
      {
        src: "/proyectos/crm-inmobiliario/01-login.png",
        alt: "Pantalla de inicio de sesión de CRM Inmobiliario Demo",
        caption: "Acceso por usuario y contraseña",
      },
      {
        src: "/proyectos/crm-inmobiliario/03-clientes.png",
        alt: "Listado de clientes del CRM Inmobiliario",
        caption: "Gestión de clientes y prospectos",
      },
      {
        src: "/proyectos/crm-inmobiliario/04-lotes.png",
        alt: "Listado de lotes del CRM Inmobiliario",
        caption: "Inventario de lotes y estados",
      },
      {
        src: "/proyectos/crm-inmobiliario/05-ventas.png",
        alt: "Listado de ventas del CRM Inmobiliario",
        caption: "Ventas y detalle de operaciones",
      },
    ],
  },
];

export const LAB_PROJECTS = [
  {
    title: "CTB Port — Forge 1.20.1",
    kind: "Sistemas · Java",
    description:
      "Port de un mod de Call to Battle (1.12.2) a Minecraft Forge 1.20.1: migración de reglas de armas, entidades, modelos y assets a Java 17 con ForgeGradle.",
    evidence: "551 clases Java · 187 archivos de test · cientos de documentos de análisis",
    tags: ["Java 17", "Forge 1.20.1", "Gradle", "JUnit"],
  },
  {
    title: "Nexus Blender Bridge",
    kind: "IA · Herramientas",
    description:
      "Servidor MCP en Node.js que conecta asistentes de IA con Blender: transporte SSE, HTTP y stdio, cliente TCP al add-on y pipeline de renders.",
    evidence: "Express · SDK MCP · SSE/HTTP/stdio · integración con el add-on de Blender",
    tags: ["Node.js", "MCP", "SSE", "Blender"],
  },
  {
    title: "Barrio Jeffrey — reconstrucción voxel",
    kind: "Datos · Python",
    description:
      "Pipeline en Python que reconstruye una manzana real de Chiclayo en Minecraft a partir de OSM, ortofoto y un modelo semántico: edificios, interiores, mobiliario y renders.",
    evidence: "109 531 bloques · 111 estructuras · export .schem + mundo 1.20.1",
    tags: ["Python", "NumPy", "OSM", "Minecraft"],
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? PROJECTS[idx - 1] : null,
    next: idx < PROJECTS.length - 1 ? PROJECTS[idx + 1] : null,
  };
}
