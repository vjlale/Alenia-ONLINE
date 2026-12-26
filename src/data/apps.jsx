import { Bot, Calculator, Camera } from 'lucide-react';

// Fichas de las apps propias que muestra /desarrollos. Match Padel no está acá porque
// se cuenta entero en src/data/trabajos.js; de Kontrol Pro se usan los planes.

/*
 * Apps propias de la startup.
 * Campos (2026-11-19):
 * - featured: tarjeta a todo el ancho con galería automática. showFeaturedBadge: muestra el sello "Destacada".
 * - audience: fila "Ideal para" (todas las apps la tienen, junto con platforms).
 * Campos nuevos (2026-11-14):
 * - priceLabel: texto del badge de precio con el monto (si falta, se usa `pricing`).
 * - gallery: strings o { src, fit: 'contain' } para imágenes que no deben recortarse.
 * - mockupType: 'phone' | 'poster' | 'desktop' (ventana de navegador, con mockupUrl y companionImage).
 * - modalContent.plans / planNote: planes que muestra AppDetailModal.
 * - secondaryLink: segundo enlace de la tarjeta y del modal ({ label, href }).
 */
export const apps = [
  {
    id: 'kontrol-pro',
    name: 'Kontrol Pro',
    tagline: 'Hablale a tu negocio. Él te responde.',
    description:
      'Gestión integral con un asistente de IA que te atiende por WhatsApp y Telegram. Ventas, finanzas, inventario, sueldos y logística: los cargás con un audio y el sistema hace el resto.',
    category: 'Gestión · IA',
    status: 'En producción',
    pricing: 'paid',
    priceLabel: 'Desde ARS $20.000/mes',
    platforms: ['Web instalable'],
    highlights: ['Asistente por WhatsApp y Telegram', 'Carga por audio', 'Ventas y finanzas', 'Inventario', 'Sueldos', 'Logística'],
    audience: ['Comercios', 'Pymes', 'Negocios con stock y empleados'],
    logo: '/images/kontrol-pro/kontrol-pro-icon.webp',
    screenshot: '/images/kontrol-pro/landing-real.webp',
    gallery: [
      '/images/kontrol-pro/landing-real.webp',
      '/images/kontrol-pro/pantalla-dashboard.webp',
      '/images/kontrol-pro/pantalla-ventas.webp',
      '/images/kontrol-pro/pantalla-inventario.webp',
      '/images/kontrol-pro/pantalla-calendario.webp',
    ],
    mockupType: 'desktop',
    mockupUrl: 'kontrolpro.app',
    appUrl: 'https://kontrolpro.app/',
    useModal: true,
    modalCtaLabel: 'Ver planes',
    ctaLabel: 'Ir a kontrolpro.app',
    accentColor: '#C97A3D',
    accentColorSoft: '#24703A',
    ctaTextColor: '#fbf7ee',
    featured: true,
    showFeaturedBadge: true,
    modalContent: {
      intro:
        'Kontrol Pro es un sistema de gestión completo con un asistente de IA que escucha. Le hablás como a un empleado: le mandás un audio, un comprobante o una pregunta, y él anota, organiza y responde. Todo queda visible al instante en la app: caja, cheques, stock y sueldos.',
      features: [
        {
          title: 'Asistente por WhatsApp y Telegram',
          description: 'Preguntale en lenguaje natural, por ejemplo "¿cuánto vendí hoy?", y te responde con tus números.',
          icon: 'MessagesSquare',
        },
        {
          title: 'Cargá todo con un audio',
          description: 'Gastos, ventas y sueldos se registran a partir de un audio. También lee comprobantes de transferencia.',
          icon: 'Mic',
        },
        {
          title: 'Ventas y finanzas',
          description: 'Cobranzas, cuenta corriente, cheques, gastos fijos, liquidez y P&L en un mismo lugar.',
          icon: 'Wallet',
        },
        {
          title: 'Inventario y stock',
          description: 'Alertas de stock bajo e historial de precios para no quedarte sin mercadería.',
          icon: 'Package',
        },
        {
          title: 'Empleados y sueldos',
          description: 'Adelantos y liquidaciones, que también se pueden cargar por audio.',
          icon: 'Users',
        },
        {
          title: 'Logística de envíos',
          description: 'Organizá las entregas con rutas optimizadas.',
          icon: 'Truck',
        },
      ],
      plans: [
        {
          name: 'Básico',
          price: 'ARS $20.000',
          period: '/mes',
          features: ['Stock, ventas, cobranzas y caja', 'Cheques, gastos fijos y P&L', 'Liquidez y proyecciones', 'Asistente por Telegram (audio y texto)', 'Recordatorios automáticos'],
        },
        {
          name: 'Intermedio',
          price: 'ARS $38.000',
          period: '/mes',
          badge: 'El más elegido',
          highlighted: true,
          features: ['Todo lo del Básico', 'Asistente por WhatsApp', 'Transcripción de audios', 'Lectura de comprobantes con IA', 'Cierre del día conversacional'],
        },
        {
          name: 'Premium',
          price: 'ARS $65.000',
          period: '/mes',
          features: ['Todo lo del Intermedio', 'Presupuestos con IA y renders', 'Logística y rutas optimizadas', 'Gestión avanzada de empleados', 'Multisucursal'],
        },
      ],
      planNote: 'Prueba gratis de 7 días, sin tarjeta. Setup único de ARS $50.000 con la instalación asistida y el onboarding incluidos.',
    },
  },
  {
    id: 'stagelab',
    name: 'StageLab',
    tagline: 'Diseñá tu próximo show en 3D antes de pisar el escenario.',
    description:
      'Estudio 3D en el navegador para diseñar shows: armás trusses, luces y pantallas LED en una sala con tus medidas, lo ves en modo show y lo recorrés en primera persona. Y si se lo pedís, una IA arma la escena por vos.',
    category: 'Eventos · 3D',
    status: 'En producción',
    pricing: 'freemium',
    priceLabel: 'Gratis, con plan Pro opcional',
    platforms: ['Web'],
    highlights: ['Trusses y luces', 'Pantallas LED', 'Sala a medida', 'Modo show', 'Recorrido en primera persona', 'Escena armada por IA'],
    audience: ['VJs', 'Iluminadores', 'Productoras'],
    logoIcon: 'Boxes',
    screenshot: '/images/stagelab/stage-plot.webp',
    gallery: [
      '/images/stagelab/stage-plot.webp',
      '/images/stagelab/modo-show.webp',
      '/images/stagelab/luces.webp',
      { src: '/images/stagelab/plano-sala.webp', fit: 'contain' },
    ],
    mockupType: 'desktop',
    mockupUrl: 'StageLab',
    appUrl: 'https://stagelab.lovable.app',
    useModal: true,
    modalCtaLabel: 'Ver planes',
    ctaLabel: 'Probar StageLab',
    accentColor: '#38bdf8',
    accentColorSoft: '#c026d3',
    featured: true,
    modalContent: {
      intro:
        'StageLab es un estudio 3D en el navegador. Armás trusses, luces y pantallas LED en una sala con tus medidas reales, ves cómo queda en modo show y recorrés el espacio en primera persona. Y si querés, la IA arma la escena por vos.',
      features: [
        { title: 'Sala a medida', description: 'Cargás el ancho, el fondo y el alto reales de la sala o el escenario.', icon: 'Move3d' },
        { title: 'Luces de show', description: 'Beams, wash, blinders y más, con movimientos en loop y sincronía con el BPM.', icon: 'Lightbulb' },
        { title: 'Pantallas LED', description: 'Una imagen o un video por pantalla para previsualizar el contenido.', icon: 'Tv' },
        { title: 'Estructuras', description: 'Truss recto, en arco y circular para armar el escenario.', icon: 'Boxes' },
        { title: 'Primera persona', description: 'Recorré el espacio caminando, como si ya estuvieras en el venue.', icon: 'Footprints' },
        { title: 'Asistente IA', description: 'Pedile la escena con palabras y la IA la arma por vos.', icon: 'Wand2' },
      ],
      plans: [
        { name: 'Gratis', price: 'Sin costo', features: ['Creá tu cuenta', 'Empezá a diseñar tus escenas'] },
        {
          name: 'Pro',
          price: 'A consultar',
          badge: 'Para shows seguidos',
          highlighted: true,
          features: ['Para VJs e iluminadores que arman shows seguido'],
        },
      ],
      planNote: 'El precio del plan Pro todavía no está publicado. Escribinos y te lo pasamos.',
    },
  },
  {
    id: 'i-streem',
    name: 'i-Streem',
    tagline: 'Streaming WebRTC profesional iPhone → PC',
    description:
      'Transmití desde tu iPhone a cualquier PC o Mac con baja latencia, multi-viewer, telemetría en vivo y Health Check pre-show. Integración directa con OBS y Resolume vía Spout/NDI. Pensada para VJs, streamers y producciones en vivo.',
    category: 'Broadcast · WebRTC',
    status: 'En producción',
    pricing: 'paid',
    priceLabel: 'USD 4/mes',
    platforms: ['Web', 'iOS', 'Android'],
    upcomingPlatforms: [],
    highlights: ['Baja latencia', 'Multi-viewer', 'Telemetría en vivo', 'Health Check pre-show', 'OBS + Resolume', 'Spout / NDI'],
    audience: ['VJs', 'Streamers', 'Producciones en vivo'],
    logo: '/images/i-streem/icon.webp',
    screenshot: '/images/i-streem/modo-estudio.png',
    gallery: [
      '/images/i-streem/modo-estudio.png',
      '/images/i-streem/health-check.webp',
      '/images/i-streem/guia-resolume.webp',
      '/images/i-streem/viewer.png',
    ],
    mockupType: 'poster',
    appUrl: 'https://i-streem.lovable.app',
    useModal: true,
    modalCtaLabel: 'Ver planes',
    // Ruta interna: la landing de i-Streem dentro del sitio
    secondaryLink: { label: 'Ver la landing', href: '/apps/i-streem' },
    accentColor: '#22d3ee',
    accentColorSoft: '#0891b2',
    featured: false,
    modalContent: {
      intro:
        'i-Streem convierte tu iPhone en una cámara profesional para tus shows y transmisiones. Mandás la señal por WebRTC a tu PC o Mac con baja latencia y la tomás directo en OBS o Resolume.',
      features: [
        { title: 'Del iPhone a tu PC o Mac', description: 'Usá la cámara del iPhone como fuente de video para tu producción.', icon: 'Smartphone' },
        { title: 'Baja latencia', description: 'Transmisión WebRTC pensada para trabajar en vivo.', icon: 'Radio' },
        { title: 'Multi-viewer', description: 'Varias señales a la vista para manejar la producción.', icon: 'Layers' },
        { title: 'Telemetría en vivo', description: 'Seguí el estado de la transmisión mientras dura el show.', icon: 'Sparkles' },
        { title: 'Health Check pre-show', description: 'Revisá la conexión antes de salir al aire.', icon: 'Check' },
        { title: 'OBS + Resolume', description: 'Integración directa vía Spout y NDI.', icon: 'Video' },
      ],
      plans: [
        { name: 'Mensual', price: 'USD 4', period: '/mes', features: ['Todas las funciones'] },
        {
          name: 'Anual',
          price: 'USD 39',
          period: '/año',
          badge: 'Ahorrás USD 9',
          highlighted: true,
          features: ['Todas las funciones', 'Equivale a USD 3,25 por mes'],
        },
      ],
      planNote: 'Probala gratis durante 30 días.',
    },
  },
  {
    id: 'e-pix',
    name: 'E-pix',
    tagline: 'Editor de fotos de productos con IA para e-commerce',
    description:
      'Convertí fotos simples de tus productos en imágenes profesionales listas para publicar. E-pix usa IA para reemplazar fondos, generar escenas lifestyle, aplicar filtros y crear variantes de beneficios en segundos. Pensada para tiendas online, catálogos y campañas.',
    category: 'IA · E-commerce',
    status: 'En producción',
    pricing: 'paid',
    priceLabel: 'Prueba gratis · Premium',
    platforms: ['Web', 'Android'],
    upcomingPlatforms: ['iOS'],
    audience: ['Tiendas online', 'Emprendedores y pymes', 'Agencias'],
    highlights: [
      'Edición con prompts',
      'Eliminar fondo',
      'Escenas lifestyle',
      'Filtros profesionales',
      'Imágenes de beneficios',
      'Descarga masiva ZIP',
    ],
    logo: '/images/e-pix/logo.webp',
    screenshot: '/images/e-pix/hero.webp',
    gallery: ['/images/e-pix/hero.webp', '/images/e-pix/ui-editor.webp', '/images/e-pix/ui-controls.webp', '/images/e-pix/backdrop.webp'],
    mockupType: 'poster',
    fanpageUrl: null,
    appUrl: 'https://aleniahub.com/e-pix/',
    useModal: true,
    secondaryLink: { label: 'Abrir E-pix', href: 'https://aleniahub.com/e-pix/' },
    accentColor: '#a855f7',
    accentColorSoft: '#6366f1',
    featured: false,
    modalContent: {
      heroImage: '/images/e-pix/hero.webp',
      backdropImage: '/images/e-pix/backdrop.webp',
      logoWide: '/images/e-pix/logo-completo.webp',
      priceNote: 'App premium. Suscripción mensual con prueba gratuita a través de Google Play.',
      intro:
        'E-pix transforma fotografías comunes de productos en imágenes profesionales optimizadas para e-commerce. Todo el proceso se hace desde tu navegador o celular, sin editores pesados, sin conocimientos de diseño.',
      features: [
        {
          title: 'Edición con prompts',
          description:
            'Describí la escena que querés y la IA la genera sobre tu producto: "sobre una mesa de mármol", "al atardecer", "estilo editorial".',
          icon: 'Wand2',
        },
        {
          title: 'Eliminar fondo automáticamente',
          description: 'Un clic y el fondo desaparece. Ideal para catálogos, Shopify, Mercado Libre e Instagram Shop.',
          icon: 'Eraser',
        },
        {
          title: 'Escenas lifestyle',
          description: 'Colocá tu producto en ambientes reales: cocinas, escritorios, exteriores. Listo para marketing y RRSS.',
          icon: 'Sparkles',
        },
        {
          title: 'Filtros y ajustes finos',
          description:
            'Vintage, blanco y negro, sepia, más controles manuales de brillo, contraste, saturación y tono en tiempo real.',
          icon: 'SlidersHorizontal',
        },
        {
          title: 'Imágenes de beneficios',
          description:
            'Generá variantes que destacan características específicas con texto personalizado, perfectas para fichas de producto.',
          icon: 'Layers',
        },
        {
          title: 'Descarga masiva',
          description: 'Empaquetá todas las versiones generadas en un ZIP listo para subir a tu tienda o entregar al cliente.',
          icon: 'Package',
        },
      ],
      useCases: [
        {
          title: 'Tiendas online',
          description: 'Unificá el estilo visual de tu catálogo sin contratar un fotógrafo ni comprar un estudio.',
        },
        {
          title: 'Emprendedores y PyMEs',
          description: 'Resolvé tus fotos de producto desde el celular, en minutos, con resultado profesional.',
        },
        {
          title: 'Agencias y marketers',
          description:
            'Generá piezas de campaña, variantes A/B y creatividades a escala sin cuellos de botella en diseño.',
        },
      ],
    },
  },
];

// Herramientas gratuitas (sección "Bonus").
// Se sacaron: Analizador de Competencia, Generador de Hashtags y Optimizador de SEO.
// 2026-11-19: se sacaron los puntajes y la cantidad de usuarios (no eran datos verificables).
export const freeTools = [
  {
    id: 'picshop',
    name: 'PicShop',
    description: 'Transformá tus productos en fichas listas para publicar en tu tienda online.',
    icon: <Camera className="h-5 w-5" />,
    color: 'teal',
    link: '/apps/picshop',
    timeToComplete: '5 min',
  },
  {
    id: 'roi',
    name: 'Calculadora de ROI',
    description: 'Calculá el retorno de tus proyectos e inversiones en tecnología y automatización.',
    icon: <Calculator className="h-5 w-5" />,
    color: 'green',
    link: '/apps/calculadora-roi',
    timeToComplete: '5 min',
  },
  {
    id: 'automatizaciones',
    name: 'Simulador de Automatizaciones',
    description: 'Mirá paso a paso cómo funciona un local con máquinas conectadas: pago, activación, accesos y control.',
    icon: <Bot className="h-5 w-5" />,
    color: 'orange',
    link: '/apps/simulador-automatizaciones',
    timeToComplete: '20 min',
  },
];
