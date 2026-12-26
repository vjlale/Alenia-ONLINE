// Trabajos de ALENIA contados en detalle. Una sola fuente para:
// - Inicio (resumen), /soluciones (tira) y /soluciones/digitales (detalle completo).
// - El HTML estático que leen los buscadores y las IA (scripts/prerender-seo.mjs).
//
// Reglas: solo datos verificables y capturas reales. Los desarrollos para clientes van
// sin nombre en src/data/catalogo.js (casosAMedida).

export const TRABAJOS = [
  {
    id: 'laia',
    nombre: 'LaIA',
    tipo: 'App, tótem y panel para un local',
    resumen: 'Una lavandería que funciona sola las 24 horas: el cliente entra, paga y lava sin que haya nadie atendiendo.',
    problema: 'Abrir un local que funcione las 24 horas, sin personal, y que el dueño pueda controlar desde el celular.',
    hicimos: [
      'La app del cliente, en 7 idiomas y sin contraseña',
      'El tótem del local, para quien no quiere usar el celular',
      'El panel del dueño, con ventas y máquinas en tiempo real',
      'La conexión con 9 máquinas y la puerta, que se abre con un QR',
    ],
    resultado: 'Del local vacío a la apertura en 69 días. En septiembre de 2026 tuvo 470 pagos reales y volvió el 45% de los que pagaron.',
    href: '/casos/laia',
    cta: 'Ver el caso completo',
    color: '#22d3ee',
    portada: { src: '/images/laia/fachada-noche.jpg', alt: 'Frente de la lavandería LaIA, de noche', width: 1400, height: 788 },
    imagenes: [
      { src: '/images/laia/panel-inicio.jpg', alt: 'Panel del dueño de LaIA, con los montos ocultos', leyenda: 'Panel del dueño (montos ocultos)', width: 1600, height: 1000 },
      { src: '/images/laia/app-home.jpg', alt: 'Pantalla de inicio de la app de LaIA', leyenda: 'App del cliente', width: 456, height: 785 },
      { src: '/images/laia/totem-inicio.jpg', alt: 'Pantalla de inicio del tótem de LaIA', leyenda: 'Tótem del local', width: 517, height: 763 },
      { src: '/images/laia/fachada-noche.jpg', alt: 'Frente de la lavandería LaIA, de noche', leyenda: 'El local, abierto las 24 horas', width: 1400, height: 788 },
    ],
  },
  {
    id: 'kontrol-pro',
    nombre: 'Kontrol Pro',
    tipo: 'Sistema de gestión para comercios',
    resumen: 'Ventas, stock, cheques, gastos y sueldos en un solo sistema. Se carga con un audio de WhatsApp.',
    problema: 'Ordenar un negocio que anota ventas, cheques, stock y sueldos en cuadernos, planillas y chats distintos.',
    hicimos: [
      'Un tablero con las ventas, los cobros y lo que vence en la semana',
      'Stock con avisos cuando un producto se está por terminar',
      'Calendario de trabajos y de entregas',
      'Un asistente que escucha un audio de WhatsApp y carga la venta',
    ],
    resultado: 'Hoy es un producto propio que cualquier comercio puede contratar, desde ARS $20.000 por mes.',
    href: 'https://kontrolpro.app/',
    cta: 'Conocer Kontrol Pro',
    color: '#4ade80',
    portada: { src: '/images/kontrol-pro/pantalla-dashboard.webp', alt: 'Tablero de Kontrol Pro con ventas, cobros y cheques', width: 1920, height: 1200 },
    video: {
      src: '/videos/kontrol-pro-demo.mp4',
      poster: '/images/kontrol-pro/demo-poster.webp',
      leyenda: 'Video de 26 segundos. El chat es una recreación y los datos son de ejemplo.',
    },
    imagenes: [
      { src: '/images/kontrol-pro/pantalla-dashboard.webp', alt: 'Tablero de Kontrol Pro con ventas, cobros y cheques', leyenda: 'Tablero (datos de ejemplo)', width: 1920, height: 1200 },
      { src: '/images/kontrol-pro/pantalla-ventas.webp', alt: 'Historial de ventas en Kontrol Pro', leyenda: 'Ventas (datos de ejemplo)', width: 1920, height: 1200 },
      { src: '/images/kontrol-pro/pantalla-inventario.webp', alt: 'Inventario de productos en Kontrol Pro', leyenda: 'Stock (datos de ejemplo)', width: 1920, height: 1200 },
      { src: '/images/kontrol-pro/pantalla-calendario.webp', alt: 'Calendario de trabajos en Kontrol Pro', leyenda: 'Calendario (datos de ejemplo)', width: 1920, height: 1200 },
      { src: '/images/kontrol-pro/movil-dashboard.webp', alt: 'Tablero de Kontrol Pro en el celular', leyenda: 'En el celular', width: 780, height: 1500 },
    ],
  },
  {
    id: 'match-padel',
    nombre: 'Match Padel',
    tipo: 'App para clubes y jugadores',
    resumen: 'Reservas, ligas, torneos y clases de un club de pádel, con la seña cobrada por Mercado Pago.',
    problema: 'Juntar en un solo lugar las reservas, las ligas y las novedades de un club de pádel.',
    hicimos: [
      'Agenda de canchas con reservas y seña por Mercado Pago',
      'Ligas, torneos y clases con inscripción',
      'Perfil del club y novedades para los jugadores',
      'Números de ocupación y actividad para el club',
    ],
    resultado: 'Está en funcionamiento y se instala desde el navegador, sin pasar por una tienda de apps.',
    href: 'https://www.appmatchpadel.com/landing',
    cta: 'Conocer Match Padel',
    color: '#a3e635',
    // Pantallas de celular: van todas juntas, una al lado de la otra.
    enTira: true,
    portada: { src: '/images/playpadel/v6/reservas.webp', alt: 'Agenda de reservas de Match Padel', width: 739, height: 1600 },
    imagenes: [
      { src: '/images/playpadel/v6/reservas.webp', alt: 'Agenda de reservas de Match Padel', leyenda: 'Agenda de canchas', width: 739, height: 1600 },
      { src: '/images/playpadel/v6/ligas.webp', alt: 'Ligas en Match Padel', leyenda: 'Ligas', width: 739, height: 1600 },
      { src: '/images/playpadel/v6/clases.webp', alt: 'Clases en Match Padel', leyenda: 'Clases', width: 739, height: 1600 },
      { src: '/images/playpadel/v6/perfil-club.webp', alt: 'Perfil del club en Match Padel', leyenda: 'Perfil del club', width: 739, height: 1600 },
    ],
  },
];

// Otros productos propios: van en chico, con link a su página o a su ficha.
export const OTROS_TRABAJOS = [
  { nombre: 'StageLab', texto: 'Diseño de shows en 3D desde el navegador: luces, pantallas y escenario.', href: '/apps' },
  { nombre: 'i-Streem', texto: 'La cámara del iPhone en la computadora, en vivo, para shows y transmisiones.', href: '/apps/i-streem' },
  { nombre: 'E-pix', texto: 'Fotos de productos listas para vender, editadas con IA.', href: '/apps' },
];

// Con qué necesidad llega la persona y qué le hacemos. Los precios son los de /soluciones/desarrollo-web.
export const NECESIDADES = [
  {
    id: 'web',
    titulo: 'Que me encuentren y me escriban',
    solucion: 'Una web',
    texto: 'Mostrás qué hacés y te consultan por WhatsApp o formulario. Preparada para Google y para las búsquedas con IA.',
    precio: 'Desde USD 149',
    detalle: { label: 'Ver planes de webs', href: '/soluciones/desarrollo-web' },
  },
  {
    id: 'tienda',
    titulo: 'Vender por internet',
    solucion: 'Una tienda online',
    texto: 'Catálogo, carrito y cobro con Mercado Pago. Vos cargás los productos y ves los pedidos en tu panel.',
    precio: 'Se cotiza según el proyecto',
  },
  {
    id: 'sistema',
    titulo: 'Ordenar mi negocio',
    solucion: 'Una app o un sistema propio',
    texto: 'Turnos, stock, presupuestos, empleados o lo que hoy llevás en planillas, en una herramienta hecha para cómo trabajás.',
    precio: 'Se cotiza según el proyecto',
  },
];
