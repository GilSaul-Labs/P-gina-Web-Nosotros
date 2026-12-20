// ============================================================================
// CONFIGURACIÓN CENTRALIZADA DE CONTENIDO — EMPRESA DE DESARROLLO
// Edita aquí los datos de contacto, precios, proyectos, imágenes y textos.
// ============================================================================

export const SITE_CONFIG = {
  brandName: 'Empresa de Desarrollo',
  tagline: 'Desarrollo de software a la medida en México',
  // TODO: Reemplaza con tu número real de WhatsApp (solo dígitos con lada 52 para el enlace)
  whatsappDisplay: '+52 XXX XXX XXXX',
  whatsappHref:
    'https://wa.me/520000000000?text=Hola%2C%20me%20interesa%20cotizar%20un%20proyecto%20con%20Empresa%20de%20Desarrollo.',
  // TODO: Reemplaza con tu correo corporativo real
  email: 'contacto@empresadedesarrollo.mx',
  githubUrl: 'https://github.com/GilSaul-Labs',
  githubLabel: 'github.com/GilSaul-Labs',
  // TODO: Configura aquí tu endpoint de Formspree (ej. "https://formspree.io/f/tu_id_aqui")
  // o integra EmailJS en src/components/PricingFaqContact.tsx
  formspreeEndpoint: '',
  location: 'México · Atención remota en todo el país',
  copyright:
    '© 2026 Empresa de Desarrollo · Desarrollo de software hecho con ❤️ en México',
};

export const NAV_LINKS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'proceso', label: 'Proceso' },
  { id: 'contacto', label: 'Contacto' },
] as const;

export const HERO_PHRASES = [
  'Páginas web',
  'Apps móviles',
  'Sistemas a la medida',
  'Soluciones con IA',
];

export interface CounterStat {
  id: string;
  value?: number;
  suffix?: string;
  displayText?: string;
  label: string;
  sublabel: string;
}

export const COUNTER_STATS: CounterStat[] = [
  {
    id: 'proyectos',
    value: 18,
    suffix: '+',
    label: 'Proyectos desarrollados',
    sublabel: 'Web, apps móviles y sistemas internos',
  },
  {
    id: 'tecnologias',
    value: 12,
    suffix: '+',
    label: 'Tecnologías dominadas',
    sublabel: 'Stack moderno, probado y mantenible',
  },
  {
    id: 'compromiso',
    value: 100,
    suffix: '%',
    label: 'Compromiso con el cliente',
    sublabel: 'Acompañamiento real de inicio a entrega',
  },
  {
    id: 'origen',
    displayText: 'Hecho en México 🇲🇽',
    label: 'Talento nacional',
    sublabel: 'Atención cercana en tu mismo horario',
  },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: 'globe' | 'smartphone' | 'layers' | 'server' | 'cpu';
  featured?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'web',
    number: '01',
    title: 'Páginas web profesionales y landing pages',
    description:
      'Sitios rápidos, claros y diseñados para convertir visitas en mensajes y cotizaciones reales. Totalmente adaptados a celular y preparados para aparecer en Google.',
    deliverables: [
      'Diseño a la medida de tu marca',
      'Velocidad optimizada y SEO base',
      'Formularios y WhatsApp integrados',
    ],
    icon: 'globe',
    featured: true,
  },
  {
    id: 'mobile',
    number: '02',
    title: 'Apps móviles multiplataforma',
    description:
      'Creamos aplicaciones fluidas para Android y iOS a partir de una sola base de código con Ionic y Angular, reduciendo costos y tiempos sin sacrificar experiencia.',
    deliverables: [
      'Publicación en Google Play y App Store',
      'Notificaciones push y modo offline',
      'Sincronización en tiempo real',
    ],
    icon: 'smartphone',
    featured: true,
  },
  {
    id: 'custom-systems',
    number: '03',
    title: 'Sistemas a la medida',
    description:
      'Control de inventarios, agendas de reservaciones, seguimiento de pedidos y paneles administrativos construidos exactamente alrededor de cómo trabaja tu negocio.',
    deliverables: [
      'Roles y permisos por usuario',
      'Reportes exportables en un clic',
      'Acceso seguro desde cualquier equipo',
    ],
    icon: 'layers',
  },
  {
    id: 'apis',
    number: '04',
    title: 'APIs y backend escalable',
    description:
      'Desarrollamos la columna vertebral de tu plataforma con NestJS y PostgreSQL: arquitectura limpia, respaldos seguros e integración con pagos o servicios externos.',
    deliverables: [
      'Documentación clara y pruebas',
      'Seguridad y cifrado de datos',
      'Listo para crecer con tu demanda',
    ],
    icon: 'server',
  },
  {
    id: 'ai',
    number: '05',
    title: 'Automatización e integración de IA',
    description:
      'Conectamos tus procesos con modelos de inteligencia artificial y flujos automáticos para responder consultas, analizar documentos y eliminar trabajo repetitivo.',
    deliverables: [
      'Búsqueda inteligente sobre tus datos (RAG)',
      'Automatización de reportes y flujos',
      'Despliegue privado en contenedores',
    ],
    icon: 'cpu',
  },
];

export interface TechItem {
  id: string;
  name: string;
  role: string;
}

export const TECH_STACK: TechItem[] = [
  { id: 'angular', name: 'Angular', role: 'Aplicaciones web robustas' },
  { id: 'ionic', name: 'Ionic', role: 'Apps Android e iOS' },
  { id: 'nestjs', name: 'NestJS', role: 'APIs y backend modular' },
  { id: 'typescript', name: 'TypeScript', role: 'Código seguro y escalable' },
  { id: 'python', name: 'Python', role: 'IA, datos y automatización' },
  { id: 'postgresql', name: 'PostgreSQL', role: 'Bases de datos confiables' },
  { id: 'docker', name: 'Docker', role: 'Despliegue reproducible' },
  { id: 'git', name: 'Git', role: 'Control y trazabilidad' },
];

export type ProjectCategory = 'Todos' | 'Web' | 'Móvil' | 'IA' | 'Sistemas';

export interface ProjectItem {
  id: string;
  title: string;
  categories: Exclude<ProjectCategory, 'Todos'>[];
  shortDescription: string;
  fullDescription: string;
  challenge: string;
  solution: string;
  highlights: string[];
  technologies: string[];
  // PERSONALIZAR IMAGEN: sustituye esta ruta por una captura propia en /src/assets/images/
  image: string;
  imageAlt: string;
  year: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'play-quiniela-mx',
    title: 'Play Quiniela MX',
    categories: ['Móvil', 'Web'],
    shortDescription:
      'App móvil full-stack de quinielas deportivas con ligas privadas, marcadores actualizados y cálculo automático de tablas.',
    fullDescription:
      'Plataforma diseñada para comunidades y grupos de aficionados al deporte en México. Permite crear torneos privados, registrar pronósticos antes del silbatazo inicial y consultar posiciones al instante sin llevar hojas de cálculo manuales.',
    challenge:
      'Organizar quinielas en grupos grandes solía depender de mensajes dispersos y conteos propensos a errores cada jornada.',
    solution:
      'Construimos una app multiplataforma en Ionic y Angular respaldada por una API en NestJS y PostgreSQL que valida horarios de cierre, calcula puntuaciones automáticamente y sincroniza rankings en tiempo real.',
    highlights: [
      'Creación de ligas privadas con código de invitación',
      'Cierre automático de pronósticos por horario oficial',
      'Ranking general y por jornada actualizado al momento',
    ],
    technologies: ['Ionic', 'Angular', 'NestJS', 'PostgreSQL', 'TypeScript'],
    // PERSONALIZAR IMAGEN: reemplaza este archivo por tu captura de Play Quiniela MX
    image: '/src/assets/images/project_play_quiniela_1797791065900.jpg',
    imageAlt: 'Interfaz móvil de Play Quiniela MX mostrando marcadores y tabla general',
    year: '2026',
  },
  {
    id: 'control-inventarios',
    title: 'Control de Inventarios',
    categories: ['Sistemas', 'Web'],
    shortDescription:
      'Sistema multiplataforma para negocios con control de entradas, salidas, alertas de stock mínimo y reportes en tiempo real.',
    fullDescription:
      'Herramienta administrativa creada para comercios y distribuidoras que necesitan visibilidad exacta de sus existencias desde computadora o tablet, evitando quiebres de stock y pérdidas por descontrol.',
    challenge:
      'Muchos negocios llevan su inventario en libretas o archivos desconectados, descubriendo faltantes cuando el cliente ya pidió el producto.',
    solution:
      'Diseñamos un panel claro con escaneo rápido, historial auditable por usuario, alertas preventivas de reabastecimiento y reportes descargables listos para cierre de mes.',
    highlights: [
      'Alertas automáticas cuando un producto llega al mínimo',
      'Control multi-sucursal y bitácora de movimientos',
      'Reportes visuales de rotación y valor de inventario',
    ],
    technologies: ['Angular', 'NestJS', 'PostgreSQL', 'TypeScript', 'Docker'],
    // PERSONALIZAR IMAGEN: reemplaza este archivo por tu captura del Control de Inventarios
    image: '/src/assets/images/project_inventarios_1797791065329.jpg',
    imageAlt: 'Panel del sistema Control de Inventarios en laptop y tablet con gráficas de existencias',
    year: '2025',
  },
  {
    id: 'cronos-rag',
    title: 'Cronos',
    categories: ['IA', 'Sistemas'],
    shortDescription:
      'Pipeline RAG desplegado en Docker que analiza problemáticas actuales contrastándolas con eventos históricos documentados.',
    fullDescription:
      'Motor de análisis contextual basado en Generación Aumentada por Recuperación (RAG). Indexa fuentes históricas verificadas para encontrar paralelismos, patrones y precedentes útiles ante decisiones y escenarios contemporáneos.',
    challenge:
      'Los modelos de lenguaje genéricos suelen responder sin fuentes verificables ni memoria estructurada de acontecimientos históricos clave.',
    solution:
      'Implementamos un pipeline reproducible en Python y Docker con búsqueda semántica vectorial, trazabilidad de citas y arquitectura modular preparada para crecer con nuevos archivos documentales.',
    highlights: [
      'Recuperación semántica con referencias verificables',
      'Contenedores Docker listos para despliegue privado',
      'Comparativa estructurada entre precedentes y contexto actual',
    ],
    technologies: ['Python', 'Docker', 'PostgreSQL', 'RAG', 'TypeScript'],
    // PERSONALIZAR IMAGEN: reemplaza este archivo por una imagen o diagrama de Cronos
    image: '/src/assets/images/project_cronos_rag_1797791066207.jpg',
    imageAlt: 'Visualización del grafo de conocimiento histórico y pipeline RAG de Cronos',
    year: '2026',
  },
  {
    id: 'universo-virtual',
    title: 'Universo Virtual Multiplataforma',
    categories: ['IA', 'Web', 'Móvil'],
    shortDescription:
      'Mundo virtual 3D interactivo accesible desde múltiples dispositivos, impulsado por inteligencia artificial agéntica.',
    fullDescription:
      'Entorno tridimensional persistente donde los usuarios exploran espacios digitales compartidos e interactúan con agentes de IA capaces de conversar, guiar recorridos y ejecutar acciones contextuales.',
    challenge:
      'Ofrecer experiencias 3D fluidas que funcionen tanto en escritorio como en dispositivos móviles sin requerir equipos de gama alta.',
    solution:
      'Combinamos renderizado optimizado multiplataforma con orquestación de agentes inteligentes en el backend, logrando interacciones naturales, baja latencia y estados sincronizados.',
    highlights: [
      'Agentes autónomos con memoria y comportamiento contextual',
      'Experiencia fluida en navegador y dispositivos móviles',
      'Arquitectura modular para incorporar nuevos escenarios 3D',
    ],
    technologies: ['TypeScript', 'Python', 'WebGL', 'IA Agéntica', 'Docker'],
    // PERSONALIZAR IMAGEN: reemplaza este archivo por tu captura del Universo Virtual
    image: '/src/assets/images/project_universo_virtual_1797791066373.jpg',
    imageAlt: 'Render arquitectónico 3D del Universo Virtual Multiplataforma con pabellones interactivos',
    year: '2026',
  },
];

export const VALUES = [
  {
    title: 'Transparencia',
    description:
      'Hablamos claro sobre alcances, tiempos y costos desde el primer día. Siempre sabes exactamente en qué etapa va tu proyecto.',
  },
  {
    title: 'Calidad',
    description:
      'Cuidamos tanto lo que ven tus clientes como el código que sostiene tu operación para evitar fallas costosas a futuro.',
  },
  {
    title: 'Cercanía',
    description:
      'Escuchamos las necesidades reales de tu negocio sin llenarte de tecnicismos. Somos un aliado técnico, no un proveedor distante.',
  },
  {
    title: 'Mejora continua',
    description:
      'Adoptamos herramientas actuales y buenas prácticas que hacen tu software más rápido, seguro y fácil de evolucionar.',
  },
];

export const TEAM_DISCIPLINES = [
  {
    id: 'frontend',
    title: 'Desarrollo Frontend',
    subtitle: 'Web y aplicaciones móviles',
    description:
      'Construimos interfaces rápidas, responsivas e intuitivas que reflejan el profesionalismo de tu marca en cualquier pantalla.',
    icon: 'layout' as const,
  },
  {
    id: 'backend',
    title: 'Desarrollo Backend',
    subtitle: 'APIs, datos e integraciones',
    description:
      'Diseñamos la lógica, las bases de datos y la seguridad que permiten que tu sistema opere con estabilidad todos los días.',
    icon: 'database' as const,
  },
  {
    id: 'ux',
    title: 'Diseño y UX',
    subtitle: 'Claridad y experiencia de usuario',
    description:
      'Transformamos procesos complejos en flujos sencillos para que tus clientes y tu equipo usen el software sin fricción.',
    icon: 'compass' as const,
  },
];

export const SPECIALTY_BARS = [
  { label: 'Desarrollo Web y Landing Pages', percentage: 96 },
  { label: 'Apps Móviles Multiplataforma (Ionic / Angular)', percentage: 92 },
  { label: 'Backend, APIs y Bases de Datos (NestJS / PostgreSQL)', percentage: 94 },
  { label: 'Diseño UI/UX y Experiencia Digital', percentage: 90 },
  { label: 'Automatización e Integración de IA', percentage: 88 },
];

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  summary: string;
  details: string;
  deliverable: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Descubrimiento',
    duration: 'Días 1 a 3',
    summary: 'Entendemos tu negocio, tus metas y el problema que quieres resolver.',
    details:
      'En una reunión breve definimos qué necesita tu proyecto, quién lo va a usar y cuáles son las funciones prioritarias para darte una propuesta clara y realista.',
    deliverable: 'Alcance definido y cronograma por etapas',
  },
  {
    step: '02',
    title: 'Diseño',
    duration: 'Semana 1 – 2',
    summary: 'Definimos la estructura visual y el recorrido de cada pantalla.',
    details:
      'Antes de escribir código, validamos contigo la apariencia, navegación y experiencia de usuario para asegurarnos de que el resultado represente a tu negocio.',
    deliverable: 'Prototipo visual aprobado por tu equipo',
  },
  {
    step: '03',
    title: 'Desarrollo',
    duration: 'Entregas semanales',
    summary: 'Programamos tu solución con tecnología moderna y avances visibles.',
    details:
      'Trabajamos en ciclos cortos donde puedes probar versiones reales en línea cada semana, dándonos retroalimentación oportuna sin esperar hasta el final.',
    deliverable: 'Código limpio y demos funcionales',
  },
  {
    step: '04',
    title: 'Pruebas',
    duration: 'Previo al lanzamiento',
    summary: 'Verificamos rendimiento, seguridad y compatibilidad en dispositivos.',
    details:
      'Probamos cada flujo en celular, tablet y escritorio, validamos formularios, velocidad de carga y casos límite para que todo funcione a la perfección.',
    deliverable: 'Validación técnica y checklist de calidad',
  },
  {
    step: '05',
    title: 'Entrega y soporte',
    duration: 'Lanzamiento + seguimiento',
    summary: 'Publicamos tu proyecto y te acompañamos para que le saques provecho.',
    details:
      'Dejamos tu sitio, app o sistema operando en producción, capacitamos a tu equipo para administrarlo y seguimos disponibles para soporte o nuevas mejoras.',
    deliverable: 'Proyecto en línea, guía de uso y garantía',
  },
];

export const ADVANTAGES = [
  {
    number: '01',
    title: 'Trato directo con quien desarrolla',
    description:
      'Sin intermediarios ni teléfonos descompuestos. Conversas directamente con el equipo técnico que diseña y programa tu software.',
  },
  {
    number: '02',
    title: 'Precios accesibles y claros',
    description:
      'Cotizaciones transparentes en pesos mexicanos, pensadas para el presupuesto de emprendedores y PyMEs, sin cargos ocultos.',
  },
  {
    number: '03',
    title: 'Tecnología moderna y duradera',
    description:
      'Construimos sobre estándares actuales que garantizan velocidad, seguridad y facilidad para agregar funciones cuando tu negocio crezca.',
  },
  {
    number: '04',
    title: 'Entregas por etapas con avances visibles',
    description:
      'Nada de desaparecer por meses: revisas avances funcionales paso a paso para tener control y tranquilidad en todo momento.',
  },
];

export interface PricingPackage {
  id: string;
  name: string;
  badge?: string;
  // PERSONALIZAR PRECIO: edita el monto inicial en MXN según tus tarifas actuales
  priceMxn: string;
  subtitle: string;
  features: string[];
  recommended?: boolean;
  ctaLabel: string;
  defaultProjectType: string;
  defaultBudget: string;
}

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'basico',
    name: 'Básico',
    // PERSONALIZAR PRECIO
    priceMxn: '$8,500 MXN',
    subtitle: 'Ideal para emprendedores y profesionales que necesitan presencia web sólida.',
    features: [
      'Landing page o sitio web informativo (hasta 5 secciones)',
      'Diseño 100% adaptable a celulares y computadoras',
      'Formulario de contacto y botón directo de WhatsApp',
      'Optimización de velocidad y SEO inicial para Google',
      'Configuración de dominio y certificado de seguridad SSL',
      '30 días de soporte técnico posterior a la entrega',
    ],
    ctaLabel: 'Cotizar paquete Básico',
    defaultProjectType: 'Página web / Landing page',
    defaultBudget: 'Menos de $10,000 MXN',
  },
  {
    id: 'profesional',
    name: 'Profesional',
    badge: 'Más elegido',
    // PERSONALIZAR PRECIO
    priceMxn: '$19,500 MXN',
    subtitle: 'Para negocios en crecimiento que buscan captar clientes y administrar su operación.',
    features: [
      'Sitio web completo administrable o sistema web inicial',
      'Diseño UI/UX personalizado acorde a tu identidad',
      'Panel privado para gestionar contenido, catálogo o pedidos',
      'Base de datos segura (PostgreSQL) y API propia',
      'Integración con redes, analítica y correo corporativo',
      'Capacitación de uso y 60 días de acompañamiento',
    ],
    recommended: true,
    ctaLabel: 'Elegir paquete Profesional',
    defaultProjectType: 'Sistema a la medida',
    defaultBudget: '$10,000 – $25,000 MXN',
  },
  {
    id: 'a-medida',
    name: 'A medida',
    // PERSONALIZAR PRECIO
    priceMxn: '$38,000 MXN',
    subtitle: 'Soluciones completas para proyectos ambiciosos: apps móviles, sistemas complejos o IA.',
    features: [
      'Aplicación móvil (Android / iOS) o sistema multiplataforma',
      'Arquitectura backend robusta (NestJS, PostgreSQL, Docker)',
      'Roles de usuario, reportes avanzados e integraciones externas',
      'Automatización de procesos o integración de IA (RAG / agentes)',
      'Entregas semanales con ambiente de pruebas dedicado',
      'Plan de soporte continuo y escalamiento a futuro',
    ],
    ctaLabel: 'Solicitar proyecto a medida',
    defaultProjectType: 'Aplicación móvil',
    defaultBudget: '$25,000 – $50,000 MXN',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: '¿Cuánto tiempo tarda en entregarse un proyecto?',
    answer:
      'Depende del alcance. Una landing page profesional suele estar lista en 1 a 2 semanas; un sitio web completo o sistema inicial toma entre 3 y 5 semanas; y una app móvil o sistema a la medida se entrega por etapas a lo largo de 6 a 10 semanas. Siempre fijamos fechas realistas antes de empezar.',
  },
  {
    question: '¿Cómo funcionan los pagos y las etapas de entrega?',
    answer:
      'Trabajamos de forma clara y sin riesgos: normalmente dividimos el proyecto en un anticipo inicial para arrancar, pagos parciales contra avances revisados y un cierre al aprobar la entrega final. Todo queda acordado por escrito.',
  },
  {
    question: '¿El código y el dominio quedan a mi nombre?',
    answer:
      'Sí, al 100%. Una vez liquidado el proyecto, tanto tu dominio como el código fuente y tus bases de datos son completamente tuyos. No te amarramos a contratos forzosos ni rentas ocultas.',
  },
  {
    question: '¿Qué pasa si solo tengo la idea y todavía no tengo diseño ni textos?',
    answer:
      'No hay problema. En la etapa de descubrimiento te ayudamos a aterrizar la idea, definir la estructura de información, redactar mensajes claros para tus clientes y crear el diseño visual desde cero.',
  },
  {
    question: '¿Ofrecen soporte y mantenimiento después de lanzar?',
    answer:
      'Sí. Todos nuestros paquetes incluyen un periodo de garantía y soporte post-entrega para resolver dudas o ajustes menores. Además, si necesitas nuevas funciones o mantenimiento mensual, podemos acompañarte de forma continua.',
  },
  {
    question: '¿Trabajan solo en una ciudad o atienden clientes en todo México?',
    answer:
      'Atendemos a negocios, emprendedores y profesionales en todo México de manera remota con videollamadas ágiles, comunicación directa por WhatsApp y seguimiento transparente en línea.',
  },
];
