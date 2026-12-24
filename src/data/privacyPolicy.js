import { SITE } from './seoPages.js'

// Política de privacidad de aleniahub.com. La usan la página de React y el HTML estático
// (scripts/prerender-seo.mjs). Describe lo que el sitio hace de verdad: si se suma un
// formulario, una herramienta de medición o un proveedor nuevo, hay que actualizarla.

export const PRIVACY_UPDATED = '24 de diciembre de 2026'

export const PRIVACY_SECTIONS = [
  {
    title: 'Quién es responsable de tus datos',
    body: [
      `ALENIA (también Alen.iA), con oficina en ${SITE.streetAddress}, ${SITE.neighborhood}, ${SITE.city}, Argentina. Para cualquier tema de privacidad escribinos a ${SITE.email}.`,
      'Esta política vale para el sitio aleniahub.com. Las apps y sitios a los que enlazamos, como Kontrol Pro, Match Padel o LaIA, tienen sus propias condiciones.',
    ],
  },
  {
    title: 'Qué datos nos das y para qué los usamos',
    body: ['Podés recorrer todo el sitio sin darnos ningún dato personal. Solo los recibimos si vos nos escribís:'],
    list: [
      'Formularios de contacto, consultoría y soluciones: nombre, email y lo que escribas en el mensaje y, según el formulario, teléfono, empresa, rubro, presupuesto y detalles del proyecto. Los usamos para responderte y prepararte una propuesta.',
      'Descarga de Kontrol+: nombre, email y rubro. Los usamos para registrar la descarga y poder contactarte por el programa.',
      'WhatsApp o email: los datos de la conversación que empieces con nosotros.',
    ],
    after: [
      'Dar estos datos es voluntario, pero sin un nombre y un medio de contacto no podemos responderte. No vendemos tus datos ni los usamos para enviarte publicidad de terceros.',
    ],
  },
  {
    title: 'Con qué servicios trabajamos',
    body: ['Para que el sitio funcione usamos estos proveedores, que pueden procesar datos fuera de la Argentina:'],
    list: [
      'EmailJS: lleva los formularios hasta nuestra casilla de correo, que es de Gmail (Google).',
      'Make: registra los pedidos de descarga de Kontrol+.',
      'Hostinger: aloja el sitio y, como todo servidor, puede registrar datos técnicos como la dirección IP.',
      'Google Fonts: entrega las tipografías del sitio, por lo que Google recibe tu dirección IP.',
      'Google Maps: solo si tocás «Cargar mapa» en la página de contacto.',
      'Google Analytics: solo si aceptás las cookies de medición.',
      'WhatsApp (Meta): solo si tocás un botón de WhatsApp.',
    ],
  },
  {
    title: 'Cookies y medición de visitas',
    body: [
      'Una cookie es un archivo chico que un sitio guarda en tu navegador. La primera vez que entrás te preguntamos cuáles aceptás:',
    ],
    list: [
      'Esenciales: guardamos en tu navegador qué elegiste sobre las cookies, para no preguntarte cada vez.',
      'De medición: si aceptás, podemos usar Google Analytics para saber qué páginas se visitan, desde qué tipo de dispositivo y zona aproximada, y si se usaron los botones de contacto. Usa cookies que empiezan con «_ga».',
    ],
    after: [
      'Si elegís «Solo esenciales», no se carga nada de Google Analytics. No usamos cookies de publicidad. Podés cambiar tu elección cuando quieras con el botón al final de esta página.',
    ],
  },
  {
    title: 'Cuánto tiempo guardamos tus datos',
    body: [
      'Guardamos tu consulta mientras sea necesaria para responderte, por la relación comercial que surja de ella o porque una ley lo exija. Podés pedirnos que la borremos antes.',
    ],
  },
  {
    title: 'Tus derechos',
    body: [
      `Podés pedirnos ver, corregir, actualizar o borrar tus datos escribiendo a ${SITE.email}. Para cuidarte, podemos pedirte que confirmes tu identidad.`,
      'La persona titular de los datos personales puede ejercer el derecho de acceso en forma gratuita a intervalos no inferiores a seis meses, salvo que acredite un interés legítimo, según el artículo 14, inciso 3, de la Ley 25.326.',
      'La Agencia de Acceso a la Información Pública, en su carácter de Órgano de Control de la Ley 25.326, tiene la atribución de atender las denuncias y reclamos de quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.',
    ],
  },
  {
    title: 'Cambios en esta política',
    body: ['Si cambiamos algo, lo publicamos en esta misma página con la fecha de actualización.'],
  },
]
