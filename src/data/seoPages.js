// Contenido GEO/AEO del sitio (lo que leen Google, ChatGPT, Perplexity, Claude, etc.).
//
// Una sola fuente para dos usos:
// 1. post-build.js arma con esto un HTML estático por ruta (dist/<ruta>.html) con el
//    texto ya escrito, para que los buscadores y las IA lo lean sin ejecutar JavaScript.
// 2. Las páginas de React muestran las mismas preguntas frecuentes (<FaqSection>), así
//    el schema FAQPage coincide con lo que ve la persona.
//
// Reglas: frases cortas, primero la respuesta, solo datos verificables (caso LaIA con
// datos publicados con autorización). No nombrar competidores. Sin servicios de marketing.

export const SITE = {
  url: 'https://aleniahub.com',
  name: 'ALENIA',
  legalName: 'Alen.iA',
  email: 'alenia.online@gmail.com',
  whatsapp: '+54 9 351 687-5178',
  whatsappUrl: 'https://wa.me/5493516875178',
  city: 'Ciudad Autónoma de Buenos Aires',
  country: 'AR',
  // Igual que el perfil de Google Maps (NAP: nombre, dirección y teléfono idénticos en todos lados).
  streetAddress: 'Gorriti 5134',
  postalCode: 'C1414BJT',
  neighborhood: 'Palermo',
  geo: { latitude: -34.588503, longitude: -58.4326495 },
  mapsUrl: 'https://maps.google.com/?cid=4490190848194270970',
  logo: 'https://aleniahub.com/images/logos-alenia/lockup-full.png?v=3',
  description:
    'ALENIA es una empresa argentina, con oficina en Palermo (Buenos Aires), que automatiza negocios físicos con hardware y software, desarrolla webs, tiendas online, apps y sistemas a medida, y tiene productos propios como Kontrol Pro, Match Padel, StageLab e i-Streem. Desarrolló el sistema de LaIA, una lavandería 24 h sin personal en Palermo.',
  sameAs: [
    'https://www.instagram.com/alen.ia_/',
    'https://www.linkedin.com/company/alen-ia/',
    'https://github.com/vjlale',
  ],
}

/** Datos del caso LaIA que se repiten en varias páginas. */
export const LAIA_FACTS = {
  address: 'Paraguay 3106, Palermo, Buenos Aires',
  firstPayment: '2 de septiembre de 2026',
  daysToOpen: 69,
  agents: 15,
  machines: '3 lavadoras y 3 secadoras Electrolux, 2 expendedoras de snacks y bebidas y una cafetera',
  stats: '800 cuentas en la app, 470 pagos reales y más de 900 servicios en septiembre de 2026; el 45% de los que pagaron volvió',
  url: 'https://applaia.com',
}

const HUB_FAQ = [
  {
    q: '¿Qué es ALENIA HUB?',
    a: 'Es la línea de ALENIA que desarrolla soluciones de automatización a medida, con hardware, software e inteligencia artificial. No es un paquete cerrado: cada proyecto se diseña para el negocio que lo encarga.',
  },
  {
    q: '¿Qué tipo de cosas automatizan?',
    a: 'Negocios y procesos físicos: locales que atienden solos, equipos que se activan sin una persona, avisos y atención con IA. Si la idea todavía no existe en el mercado, la diseñamos con vos.',
  },
  {
    q: '¿Venden el sistema de LaIA?',
    a: 'No. Ese desarrollo se hizo a medida para LaIA y es exclusivo de ese proyecto. Para tu negocio diseñamos una solución nueva, pensada para lo que necesitás.',
  },
  {
    q: '¿Cómo empieza un proyecto?',
    a: 'Nos contás qué querés automatizar. Relevamos cómo trabajás hoy y te proponemos una solución con alcance, tiempos y etapas.',
  },
  {
    q: '¿Con qué equipos y sistemas trabajan?',
    a: 'Con los que ya tenés o con equipos nuevos. Antes de cotizar revisamos qué se puede conectar y qué conviene desarrollar.',
  },
  {
    q: '¿Cuánto tarda en estar funcionando?',
    a: 'Depende del proyecto. Como referencia, LaIA pasó de un local vacío a abrir al público en 69 días.',
  },
]

// Pregunta que se muestra en Inicio.
const HOME_TOTEM_FAQ = {
  q: '¿Qué diferencia hay entre un tótem de cobro y ALENIA HUB?',
  a: 'Un tótem cobra. ALENIA HUB diseña la solución completa para tu negocio: los equipos, el software y la IA que hagan falta para que funcione solo.',
}

const LAIA_FAQ = [
  {
    q: '¿Qué es LaIA?',
    a: `Una lavandería self-service abierta las 24 horas y sin personal, en ${LAIA_FACTS.address}. El cliente entra con QR, paga desde el celular o el tótem y usa las máquinas solo.`,
  },
  {
    q: '¿Quién desarrolló LaIA?',
    a: `ALENIA. El fundador dirigió a un equipo de ${LAIA_FACTS.agents} agentes de IA que escribió todo el software. Del local vacío a la apertura pasaron ${LAIA_FACTS.daysToOpen} días; el primer pago real fue el ${LAIA_FACTS.firstPayment}.`,
  },
  {
    q: '¿Qué tiene conectado LaIA?',
    a: `${LAIA_FACTS.machines}; puerta con QR y cerradura magnética; app en 7 idiomas sin contraseña; tótem; panel del dueño en tiempo real y alertas al celular las 24 horas.`,
  },
  {
    q: '¿Qué resultados tuvo LaIA?',
    a: `${LAIA_FACTS.stats}. Uno de cada cinco servicios se usa de noche, cuando un local tradicional estaría cerrado.`,
  },
]

const PRECIO_WEB_FAQ = {
  q: '¿Cuánto cuesta hacer una web con ALENIA?',
  a: 'Una web de una página arranca en USD 149, un sitio de hasta 7 páginas en USD 299 y una plataforma con app en USD 649. Las tiendas, las apps y los sistemas a medida se cotizan según lo que necesites.',
}

const HOME_FAQ = [
  {
    q: '¿Qué hace ALENIA?',
    a: 'ALENIA es una empresa argentina que hace tres cosas: automatiza negocios físicos con hardware y software (ALENIA HUB), desarrolla webs, tiendas online y sistemas a medida, y tiene apps propias listas para usar, como Kontrol Pro, Match Padel, StageLab e i-Streem.',
  },
  {
    q: '¿Qué trabajos hizo ALENIA?',
    a: 'LaIA, una lavandería de Palermo que funciona 24 horas sin personal; Kontrol Pro, un sistema de gestión para comercios; y Match Padel, una app para clubes de pádel. También tiendas online, webs y sistemas para clientes de gastronomía, industria, arte, construcción, salud y deporte.',
  },
  PRECIO_WEB_FAQ,
  {
    q: '¿Hay que pagar una suscripción por mes?',
    a: 'No en los desarrollos a medida: los pagás una vez y son tuyos. Las apps listas para usar tienen su propio plan, por ejemplo Kontrol Pro, desde ARS $20.000 por mes.',
  },
  {
    q: '¿Todo lo que hacen lleva inteligencia artificial?',
    a: 'No. La usamos cuando resuelve algo, por ejemplo para cargar una venta con un audio. Muchos trabajos son webs, tiendas o sistemas de gestión que no la necesitan.',
  },
  HOME_TOTEM_FAQ,
  {
    q: '¿Dónde está ALENIA y cómo los contacto?',
    a: `Estamos en ${SITE.streetAddress}, ${SITE.neighborhood}, Buenos Aires, y trabajamos con negocios de todo el país. Escribinos por WhatsApp al ${SITE.whatsapp} o a ${SITE.email}.`,
  },
]

const DIGITALES_FAQ = [
  PRECIO_WEB_FAQ,
  {
    q: '¿Cuánto tarda en estar lista una web?',
    a: 'Una web de una página, alrededor de un mes. Un sitio de hasta 7 páginas, 6 semanas. Una plataforma con app, unos 3 meses.',
  },
  {
    q: '¿Necesito una web o una app?',
    a: 'Si querés que te encuentren y te escriban, una web. Si la vas a usar todos los días para trabajar, o la van a usar seguido tus clientes, conviene una app o un sistema. Si no estás seguro, contanos el problema y te decimos.',
  },
  {
    q: '¿Puedo cambiar cosas yo solo después?',
    a: 'Podemos incluir un panel para que cargues productos, precios, textos o turnos sin depender de nosotros. Lo definimos en la propuesta.',
  },
]

export const FAQS = {
  home: HOME_FAQ,
  hub: HUB_FAQ,
  laia: LAIA_FAQ,
  digitales: DIGITALES_FAQ,
}

/**
 * Páginas con HTML estático. `summary` es la respuesta directa (2-3 frases);
 * `points` son viñetas cortas; `faq` se publica también como schema FAQPage.
 */
export const SEO_PAGES = [
  {
    path: '/',
    title: 'ALENIA | Automatización, webs y apps a medida en Argentina',
    description:
      'ALENIA automatiza negocios con hardware y software, y hace webs, tiendas online, apps y sistemas a medida. Conocé LaIA, Kontrol Pro y Match Padel. Palermo, Buenos Aires.',
    h1: 'Automatización, webs y apps a medida para tu negocio',
    summary:
      'ALENIA es una empresa argentina que automatiza negocios físicos, hace webs, tiendas y sistemas a medida, y tiene apps propias listas para usar. Trabaja desde Palermo, Buenos Aires, para todo el país.',
    points: [
      'ALENIA HUB: locales, máquinas y procesos que funcionan solos',
      'Webs, tiendas online, apps y sistemas a medida, sin pago mensual',
      'Apps propias listas para usar: Kontrol Pro, Match Padel, StageLab, i-Streem y E-pix',
    ],
    links: [
      ['/soluciones/hub', 'ALENIA HUB'],
      ['/soluciones/digitales', 'Webs y apps a medida'],
      ['/apps', 'Apps listas para usar'],
      ['/casos/laia', 'Caso real: LaIA'],
      ['/contacto', 'Contacto'],
    ],
    trabajos: 'resumen',
    faq: HOME_FAQ,
  },
  {
    path: '/soluciones/hub',
    title: 'ALENIA HUB | Automatización a medida con hardware, software e IA',
    description:
      'Traenos el desafío y lo automatizamos. ALENIA HUB desarrolla soluciones a medida con hardware, software e IA para negocios físicos. Caso real: LaIA, 24 h sin personal.',
    h1: 'ALENIA HUB: traenos el desafío, nosotros lo automatizamos',
    summary:
      'ALENIA HUB desarrolla soluciones de automatización a medida con hardware, software e inteligencia artificial. No es un paquete cerrado: cada proyecto se diseña para el negocio que lo encarga. Caso real: LaIA, una lavandería que funciona sola las 24 horas.',
    points: [
      'Hardware a medida: placas, sensores y conexiones',
      'Software a medida: apps, pantallas y paneles con tu marca',
      'IA aplicada: asistentes que atienden, avisan y resuelven',
      'Integraciones con los equipos y sistemas que ya usás',
      'Cuatro pasos: nos contás el desafío, diseñamos, construimos y ponemos en marcha',
    ],
    links: [
      ['/casos/laia', 'Ver el caso LaIA'],
      ['/contacto', 'Contanos tu desafío'],
    ],
    faq: HUB_FAQ,
    schemaType: 'Service',
    service: { name: 'ALENIA HUB', serviceType: 'Automatización a medida con hardware, software e IA' },
  },
  {
    path: '/casos/laia',
    title: 'Caso LaIA | Lavandería 24 h sin personal hecha por ALENIA',
    description:
      'Cómo ALENIA armó LaIA en 69 días: lavandería self-service 24 h sin personal en Palermo, con 9 máquinas y puerta conectadas, app, tótem y panel. Datos reales.',
    h1: 'LaIA: un local que funciona solo, las 24 horas',
    summary: `LaIA es una lavandería self-service sin personal en ${LAIA_FACTS.address}. ALENIA la construyó en ${LAIA_FACTS.daysToOpen} días con un equipo de ${LAIA_FACTS.agents} agentes de IA dirigido por el fundador. El primer pago real fue el ${LAIA_FACTS.firstPayment}.`,
    points: [
      LAIA_FACTS.machines,
      'Puerta con QR y cerradura magnética',
      'App en 7 idiomas, tótem y panel del dueño',
      'Regla de oro: ninguna máquina arranca sin pago confirmado',
      LAIA_FACTS.stats,
    ],
    links: [
      ['/soluciones/hub', 'Traenos tu desafío'],
      [LAIA_FACTS.url, 'Sitio de LaIA'],
    ],
    faq: LAIA_FAQ,
    schemaType: 'Article',
  },
  {
    path: '/soluciones',
    title: 'Soluciones | ALENIA - Automatización a medida, webs y apps',
    description:
      'Dos formas de trabajar con ALENIA: ALENIA HUB para que tu local o tus máquinas funcionen solos, y webs, tiendas y sistemas a medida.',
    h1: 'Soluciones de ALENIA',
    summary:
      'Hay dos formas de trabajar con ALENIA. ALENIA HUB automatiza locales, máquinas y procesos con hardware y software. Webs y apps a medida resuelve lo que pasa en una pantalla: que te encuentren, vender por internet u ordenar tu negocio.',
    points: ['ALENIA HUB: automatización a medida', 'Webs desde USD 149', 'Tiendas online, apps y sistemas a medida'],
    trabajos: 'resumen',
    links: [
      ['/soluciones/hub', 'ALENIA HUB'],
      ['/soluciones/digitales', 'Apps y webs'],
    ],
  },
  {
    path: '/soluciones/digitales',
    title: 'Webs, tiendas y apps a medida | Trabajos hechos | ALENIA',
    description:
      'Webs desde USD 149, tiendas online, apps y sistemas a medida. Mirá por dentro los trabajos que hicimos: qué problema había, qué hicimos y cómo quedó.',
    h1: 'Webs y apps hechas para cómo trabajás',
    summary:
      'ALENIA hace webs, tiendas online, apps y sistemas de gestión a medida para negocios de Argentina. Las webs arrancan en USD 149; las tiendas, apps y sistemas se cotizan según el proyecto. Se paga una vez y no hay cuota mensual.',
    points: [
      'Web: para que te encuentren y te escriban',
      'Tienda online: catálogo, carrito y cobro con Mercado Pago',
      'App o sistema propio: turnos, stock, presupuestos y empleados en un solo lugar',
    ],
    links: [
      ['/soluciones/desarrollo-web', 'Planes de webs'],
      ['/apps', 'Apps listas para usar'],
      ['/contacto', 'Contanos tu proyecto'],
    ],
    faq: DIGITALES_FAQ,
    trabajos: 'detalle',
    schemaType: 'Service',
    service: { name: 'Webs y apps a medida', serviceType: 'Desarrollo de webs, tiendas online, apps y sistemas a medida' },
  },
  {
    path: '/apps',
    title: 'Apps y desarrollos de ALENIA',
    description:
      'Apps creadas por ALENIA (Kontrol Pro, StageLab, Match Padel, i-Streem, E-pix y más) y software a medida para clientes de distintos rubros.',
    h1: 'Apps y desarrollos de ALENIA',
    summary:
      'Productos propios que ya están funcionando: Kontrol Pro (ventas y stock), StageLab, Match Padel, i-Streem (cámara del celular a la PC) y E-pix. Además, más productos (como LiveVote, votación en vivo para eventos), otros en beta y desarrollos hechos a medida para clientes.',
    points: ['Kontrol Pro', 'StageLab', 'Match Padel', 'i-Streem', 'E-pix'],
    links: [
      ['/kontrol-plus', 'Kontrol+'],
      ['/play-padel', 'Match Padel'],
      ['/apps/i-streem', 'i-Streem'],
    ],
  },
  {
    path: '/automatizaciones',
    title: 'Automatizaciones para tu negocio | ALENIA',
    description:
      'Automatizamos lo que hoy hacés a mano: respuestas por WhatsApp, recordatorios, reportes y conexión entre sistemas. Y con ALENIA HUB, también tu negocio físico.',
    h1: 'Dejá de hacer a mano lo que se puede hacer solo',
    summary:
      'Respuestas por WhatsApp, recordatorios, seguimiento de ventas, reportes y conexión entre sistemas. Si el desafío incluye equipos físicos, ALENIA HUB lo resuelve con hardware a medida.',
    points: ['WhatsApp y recordatorios', 'Reportes automáticos', 'Conexión entre sistemas'],
    links: [['/soluciones/hub', 'ALENIA HUB']],
  },
  {
    path: '/kontrol-plus',
    title: 'Kontrol+ | Programa gratis de ventas y stock para Windows | ALENIA',
    description:
      'Kontrol+ es un programa gratuito para controlar ventas y stock. Funciona sin internet, con reportes, ofertas y sugerencias de reposición. Para Windows 10/11.',
    h1: 'Kontrol+: ventas y stock sin internet',
    summary:
      'Kontrol+ es un programa gratis de ALENIA para controlar ventas y stock en Windows 10 y 11. Funciona sin internet y trae reportes, ofertas y sugerencias de reposición.',
    points: ['Gratis', 'Funciona sin internet', 'Reportes y sugerencias de reposición'],
  },
  {
    path: '/play-padel',
    title: 'Match Padel | Armá partidos y llená tu club | ALENIA',
    description:
      'Match Padel: formá tu dupla, desafiá a otras de tu nivel, gestioná las reservas de tu club y fidelizá a tus socios. Torneos, ranking y muro social.',
    h1: 'Match Padel: armá partidos y llená tu club',
    summary:
      'App de ALENIA para jugadores y clubes de pádel: formar dupla, desafiar a otras de tu nivel, reservar canchas, torneos y ranking.',
    points: ['Duplas y desafíos por nivel', 'Reservas del club', 'Torneos y ranking'],
  },
  {
    path: '/apps/i-streem',
    title: 'i-Streem | Streaming de iPhone a PC con baja latencia | ALENIA',
    description:
      'i-Streem transmite desde tu iPhone a cualquier PC o Mac con baja latencia por WebRTC. Multi-viewer, telemetría en vivo e integración con OBS y Resolume.',
    h1: 'i-Streem: del iPhone a la PC, en vivo',
    summary:
      'i-Streem es la app de ALENIA para transmitir desde un iPhone a una PC o Mac con baja latencia. Se integra con OBS y Resolume.',
    points: ['Baja latencia por WebRTC', 'Varios visores', 'Integración con OBS y Resolume'],
  },
  {
    path: '/blog',
    title: 'Blog de ALENIA | Automatización, IA y casos reales',
    description:
      'Notas de ALENIA sobre automatización de negocios, IA aplicada y casos reales como LaIA, la lavandería 24 h sin personal.',
    h1: 'Blog de ALENIA',
    summary: 'Notas sobre automatización, IA aplicada y casos reales como LaIA.',
  },
  {
    path: '/contacto',
    title: 'Contacto | ALENIA',
    description: `Contactá a ALENIA por WhatsApp (${SITE.whatsapp}) o por mail. Automatización a medida, apps y webs. Palermo, Buenos Aires.`,
    h1: 'Hablemos de tu proyecto',
    summary: `Escribinos por WhatsApp al ${SITE.whatsapp} o a ${SITE.email}. Contanos qué querés automatizar.`,
  },
  {
    path: '/apps/calculadora-roi',
    title: 'Calculadora de ROI gratis en pesos | ALENIA',
    description:
      'Calculá gratis el ROI (retorno de tu inversión): poné cuánto invertiste y cuánto generó, y mirá el porcentaje y la ganancia o pérdida en pesos.',
    h1: 'Calculadora de ROI',
    summary:
      'Herramienta gratis para saber si una inversión rindió. Ingresás lo que invertiste y lo que generó, y te muestra el porcentaje de retorno y la ganancia o pérdida en pesos.',
    links: [['/apps', 'Todas las apps']],
  },
  {
    path: '/apps/simulador-automatizaciones',
    title: 'Simulador de automatizaciones para negocios | ALENIA',
    description:
      'Mirá paso a paso cómo funciona un negocio automatizado: lavado con QR, compra en una vending y acceso al local sin llaves ni personal.',
    h1: 'Simulador de Automatización',
    summary:
      'Elegí un ejemplo y mirá cada paso: un lavado que arranca solo con QR, una compra en una máquina vending o la entrada a un local sin llaves.',
    links: [['/apps', 'Todas las apps'], ['/soluciones/hub', 'ALENIA HUB']],
  },
  {
    path: '/apps/picshop',
    title: 'PicShop AI Studio | Editor de imágenes con IA | ALENIA',
    description: 'PicShop AI Studio es el editor de imágenes con inteligencia artificial de ALENIA. Se usa desde el navegador.',
    h1: 'PicShop AI Studio',
    summary: 'Editor de imágenes con inteligencia artificial de ALENIA, para usar desde el navegador.',
    links: [['/apps', 'Todas las apps']],
  },
  {
    path: '/politica-privacidad',
    title: 'Política de privacidad | ALENIA',
    description:
      'Qué datos recibe ALENIA en aleniahub.com, para qué los usa, qué cookies hay y cómo pedir que se corrijan o borren.',
    h1: 'Política de privacidad',
    summary: 'Te contamos en simple qué datos recibimos en aleniahub.com, para qué los usamos y cómo pedirnos que los corrijamos o los borremos.',
  },
]
