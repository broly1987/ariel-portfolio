export type ProjectStatus = 'production' | 'development' | 'soon';

export interface ProjectImage {
  src: string;
  caption: { es: string; en: string };
}

export interface Project {
  id: string;
  /** Segmento de URL: /proyectos/<slug> */
  slug: string;
  name: string;
  status: ProjectStatus;
  year: string;
  /** Etiqueta corta bajo el nombre (una línea) */
  tagline: { es: string; en: string };
  /** Resumen para las cards del listado */
  summary: { es: string; en: string };
  /** Texto largo de la página de detalle, un párrafo por elemento */
  body: { es: string[]; en: string[] };
  /** Qué hace el sistema, en concreto */
  highlights: { es: string[]; en: string[] };
  /** El problema que resuelve, para la ficha del detalle */
  problem: { es: string; en: string };
  role: { es: string; en: string };
  tech: string[];
  /** Imagen de portada en las cards. Vacío = se dibuja un marco con la inicial */
  cover?: string;
  /** Galería de la página de detalle */
  images: ProjectImage[];
  /** Nota de estado, ej. clientes activos */
  meta?: { es: string; en: string };
}

/** Las capturas viven en public/proyectos/<id>/ (generadas con `npm run images`). */
const agendappShots: ProjectImage[] = [
  { src: '01-portada', caption: { es: 'Presentación del producto', en: 'Product overview' } },
  { src: '02-pagina-publica', caption: { es: 'Página pública del negocio', en: 'Public storefront' } },
  { src: '03-reserva', caption: { es: 'Flujo de reserva en tres pasos', en: 'Three-step booking flow' } },
  { src: '04-cuenta-cliente', caption: { es: 'Cuenta del cliente e historial', en: 'Customer account and history' } },
  { src: '05-whatsapp', caption: { es: 'Confirmaciones y recordatorios por WhatsApp', en: 'WhatsApp confirmations and reminders' } },
  { src: '06-dashboard', caption: { es: 'Panel del dueño: ingresos y citas del día', en: 'Owner dashboard: revenue and today’s bookings' } },
  { src: '07-calendario', caption: { es: 'Calendario por empleado', en: 'Per-employee calendar' } },
  { src: '08-clientes', caption: { es: 'Ficha de clientes', en: 'Customer records' } },
  { src: '09-servicios-empleados', caption: { es: 'Servicios, horarios y personal', en: 'Services, schedules and staff' } },
  { src: '10-cupones', caption: { es: 'Cupones y campañas', en: 'Coupons and campaigns' } },
  { src: '11-productos', caption: { es: 'Catálogo de productos', en: 'Product catalog' } },
  { src: '12-caja-pos', caption: { es: 'Caja y punto de venta', en: 'Register and point of sale' } },
  { src: '13-balance-cierre', caption: { es: 'Cierre de turno y cuadre', en: 'Shift close and reconciliation' } },
  { src: '14-idiomas-negocios', caption: { es: 'Multi-idioma y multi-negocio', en: 'Multi-language, multi-business' } },
  { src: '15-precios-cta', caption: { es: 'Planes y precios', en: 'Plans and pricing' } },
].map((shot) => ({ ...shot, src: `/proyectos/agendapp/${shot.src}.webp` }));

const hardwallShots: ProjectImage[] = [
  {
    src: '01-dashboard',
    caption: {
      es: 'Panel principal: personal activo, asistencia del día y salarios del mes',
      en: 'Main dashboard: active staff, attendance today and payroll for the month',
    },
  },
  {
    src: '02-contratos',
    caption: {
      es: 'Gestión de contratos laborales y plantillas',
      en: 'Employment contract and template management',
    },
  },
  {
    src: '03-asistencia',
    caption: {
      es: 'Calendario de asistencia con días hábiles y feriados',
      en: 'Attendance calendar with working days and public holidays',
    },
  },
  {
    src: '04-reportes',
    caption: {
      es: 'Reportes de asistencia, nómina, impuestos y gastos',
      en: 'Attendance, payroll, tax and expense reports',
    },
  },
].map((shot) => ({ ...shot, src: `/proyectos/hardwall/${shot.src}.webp` }));

export const projects: Project[] = [
  {
    id: 'agendapp',
    slug: 'agendapp',
    name: 'AgendApp',
    status: 'production',
    year: '2025',
    tagline: {
      es: 'Agendamiento y punto de venta multi-tenant',
      en: 'Multi-tenant scheduling and point of sale',
    },
    summary: {
      es: 'Reservas online, bot de WhatsApp, caja y tienda pública para salones, clínicas y negocios de servicios. Cada negocio con su propio schema y su propio dominio.',
      en: 'Online booking, WhatsApp bot, register and public storefront for salons, clinics and service businesses. Each business gets its own schema and its own domain.',
    },
    problem: {
      es: 'Los negocios de servicios pierden citas en el chat: mensajes sin responder, dobles reservas y una caja que se cuadra a mano cada noche.',
      en: 'Service businesses lose bookings in the chat: unanswered messages, double bookings, and a till reconciled by hand every night.',
    },
    role: {
      es: 'Diseño, backend, frontend, bot y despliegue',
      en: 'Design, backend, frontend, bot and deployment',
    },
    body: {
      es: [
        'AgendApp es una plataforma multi-tenant: cada negocio tiene su portal público, su panel de administración y su propio schema de PostgreSQL, aislado del resto. El cliente reserva desde el link que el negocio comparte, sin instalar nada y sin crear cuenta.',
        'El bot de WhatsApp confirma la cita, manda el recordatorio y avisa cuando alguien cancela, así el hueco vuelve a quedar libre. La caja cierra el turno con cuadre multi-moneda y las impresoras térmicas reciben el ticket por MQTT, lo que permite imprimir sin depender del driver del navegador.',
        'Todo está pensado para conexión intermitente: la interfaz funciona offline-first y sincroniza cuando la red vuelve. La tienda pública se configura en cuatro idiomas para servir a un país donde el cliente puede llegar hablando neerlandés, español, inglés o sranan tongo.',
      ],
      en: [
        'AgendApp is a multi-tenant platform: every business gets its own public portal, its own admin panel, and its own PostgreSQL schema, isolated from the rest. Customers book from a link the business shares, with nothing to install and no account to create.',
        'The WhatsApp bot confirms the appointment, sends the reminder, and announces cancellations so the slot frees up again. The register closes the shift with multi-currency reconciliation, and thermal printers get the receipt over MQTT, which means printing does not depend on the browser driver.',
        'Everything is built for patchy connections: the interface is offline-first and syncs when the network returns. The public storefront is configurable in four languages, for a country where a customer may arrive speaking Dutch, Spanish, English or Sranan Tongo.',
      ],
    },
    highlights: {
      es: [
        'Aislamiento por schema de PostgreSQL para cada negocio',
        'Recordatorios automáticos y confirmaciones por WhatsApp',
        'Caja con cierre de turno y cuadre multi-moneda',
        'Impresión térmica vía MQTT y modo kiosk',
        'Tienda pública configurable en 4 idiomas',
      ],
      en: [
        'PostgreSQL schema isolation per business',
        'Automatic reminders and confirmations over WhatsApp',
        'Register with shift closing and multi-currency reconciliation',
        'Thermal printing over MQTT and kiosk mode',
        'Configurable public storefront in 4 languages',
      ],
    },
    tech: ['React', 'Node.js', 'Python', 'WhatsApp Business API', 'MQTT', 'PostgreSQL', 'Docker'],
    cover: '/proyectos/agendapp/06-dashboard.webp',
    images: agendappShots,
    meta: { es: 'En producción · cliente activo', en: 'In production · active client' },
  },
  {
    id: 'hardwall',
    slug: 'hardwall',
    name: 'Hardwall',
    status: 'development',
    year: '2026',
    tagline: {
      es: 'Operación y nómina para empresas de vigilancia',
      en: 'Operations and payroll for security firms',
    },
    summary: {
      es: 'Seguimiento GPS de patrullas en vivo, control de personal y nómina con las reglas fiscales de Suriname, para empresas de seguridad privada.',
      en: 'Live GPS patrol tracking, staff control and payroll under Suriname tax rules, for private security companies.',
    },
    problem: {
      es: 'La operación de vigilancia se controla por radio y planilla: nadie sabe con certeza qué patrulla pasó por dónde, y la nómina se calcula a mano con recargos y feriados.',
      en: 'Security operations run on radio and spreadsheets: nobody knows for sure which patrol passed where, and payroll is calculated by hand with premiums and holidays.',
    },
    role: {
      es: 'Arquitectura, backend, tiempo real y módulo de nómina',
      en: 'Architecture, backend, realtime and payroll module',
    },
    body: {
      es: [
        'Hardwall junta en un solo sistema lo que hoy vive en radios, cuadernos y hojas de cálculo. Las patrullas reportan su posición y el supervisor las ve moverse en el mapa en tiempo real sobre WebSockets, con historial de recorrido por turno.',
        'El módulo de recursos humanos calcula la nómina con los tramos progresivos de Loonbelasting de Suriname, aplica automáticamente las primas de domingo y de días feriados, y emite el recibo de pago en PDF con su flujo de aprobación.',
        'Sobre esa base se apoyan el asistente de IA para consultas de operación, el reconocimiento facial para control de acceso y la integración con drones de patrullaje.',
      ],
      en: [
        'Hardwall pulls into one system what today lives in radios, notebooks and spreadsheets. Patrols report their position and the supervisor watches them move on the map in real time over WebSockets, with a route history per shift.',
        'The HR module computes payroll using Suriname’s progressive Loonbelasting brackets, applies Sunday and public-holiday premiums automatically, and issues the PDF payslip with its approval workflow.',
        'On top of that foundation sit the AI assistant for operational questions, facial recognition for access control, and patrol-drone integration.',
      ],
    },
    highlights: {
      es: [
        'Posición de patrullas en vivo sobre WebSockets',
        'Nómina con tramos progresivos de Loonbelasting',
        'Primas automáticas de domingo y días feriados',
        'Recibos de pago en PDF y flujos de aprobación',
        'Contratos, documentos y control de asistencia por empleado',
        'Interfaz en neerlandés e inglés',
      ],
      en: [
        'Live patrol positions over WebSockets',
        'Payroll with progressive Loonbelasting brackets',
        'Automatic Sunday and public-holiday premiums',
        'PDF payslips and approval workflows',
        'Contracts, documents and per-employee attendance',
        'Interface in Dutch and English',
      ],
    },
    tech: ['React', 'Python', 'WebSockets', 'PostgreSQL', 'Visión por computadora'],
    cover: '/proyectos/hardwall/01-dashboard.webp',
    images: hardwallShots,
  },
  {
    id: 'donorledger',
    slug: 'donorledger',
    name: 'DonorLedger',
    status: 'development',
    year: '2026',
    tagline: {
      es: 'Contabilidad de donantes para organizaciones sin fines de lucro',
      en: 'Donor accounting for nonprofits',
    },
    summary: {
      es: 'Gestión de donantes y movimientos en varias monedas con registro de auditoría completo, pensado para fundaciones que tienen que rendir cuentas.',
      en: 'Donor management and multi-currency movements with a complete audit trail, built for foundations that have to account for every cent.',
    },
    problem: {
      es: 'Una fundación que recibe en USD, EUR y SRD termina con tres planillas distintas y ninguna que sirva para auditar.',
      en: 'A foundation receiving USD, EUR and SRD ends up with three separate spreadsheets and none that survives an audit.',
    },
    role: {
      es: 'Modelo de datos, backend, reportes y portal del donante',
      en: 'Data model, backend, reporting and donor portal',
    },
    body: {
      es: [
        'DonorLedger trata cada movimiento como un asiento inmutable: no se edita ni se borra, se reversa, y el reverso queda enlazado al original. Eso hace que el historial se sostenga frente a una auditoría.',
        'El saldo de cada donante se mantiene desglosado por moneda (USD, EUR, SRD), sin conversiones que escondan de dónde salió el dinero. Los reportes se exportan a Excel en varias hojas y se pueden acotar por período.',
        'El portal del donante le muestra a quien aporta el destino de su dinero, y la jerarquía de roles exige aprobación según el monto del movimiento.',
      ],
      en: [
        'DonorLedger treats every movement as an immutable entry: it is never edited or deleted, only reversed, and the reversal stays linked to the original. That is what keeps the history standing up to an audit.',
        'Each donor balance is kept broken down by currency (USD, EUR, SRD), with no conversions hiding where the money came from. Reports export to multi-sheet Excel and can be scoped by period.',
        'The donor portal shows contributors where their money went, and the role hierarchy requires approval based on the amount of the movement.',
      ],
    },
    highlights: {
      es: [
        'Transacciones inmutables con reversos y trazabilidad',
        'Saldo por donante desglosado por moneda',
        'Exportación a Excel en varias hojas y reportes por período',
        'Jerarquía de roles y aprobaciones por monto',
        'Portal público para el donante',
      ],
      en: [
        'Immutable transactions with reversals and traceability',
        'Per-donor balance broken down by currency',
        'Multi-sheet Excel export and reports by period',
        'Role hierarchy and approvals by amount',
        'Public portal for donors',
      ],
    },
    tech: ['React', 'Node / Express', 'PostgreSQL', 'Multi-tenant'],
    images: [],
  },
];

export const getProject = (slug?: string) => projects.find((p) => p.slug === slug);

/** Slots reservados para los próximos proyectos (se renderizan como cards vacías) */
export const upcomingSlots = 2;
