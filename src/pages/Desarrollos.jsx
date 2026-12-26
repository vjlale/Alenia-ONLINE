import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { ArrowRight, Smartphone } from 'lucide-react';

import AppDetailModal from '../components/apps/AppDetailModal';
import AppShowcaseCard from '../components/apps/AppShowcaseCard';
import CompactAppCard from '../components/apps/CompactAppCard';
import FreeToolCard from '../components/apps/FreeToolCard';
import FaqSection from '../components/common/FaqSection';
import Necesidades from '../components/common/Necesidades';
import TrabajoDetalle from '../components/common/TrabajoDetalle';
import ServiceFormModal from '../components/forms/ServiceFormModal';
import { apps, freeTools } from '../data/apps';
import { casosAMedida, productos } from '../data/catalogo';
import { FAQS, SEO_PAGES } from '../data/seoPages';
import { TRABAJOS } from '../data/trabajos';

// 2026-12-26: une las antiguas /apps y /soluciones/digitales, que mostraban casi lo mismo
// (las direcciones viejas redirigen acá). Primero los trabajos en detalle, después las apps
// propias y los desarrollos para clientes. Los textos están en src/data/trabajos.js,
// src/data/apps.jsx y src/data/catalogo.js.

const SITE_URL = 'https://aleniahub.com';
const PAGE_PATH = '/desarrollos';
const SEO = SEO_PAGES.find((p) => p.path === PAGE_PATH);
const OG_IMAGE_URL = `${SITE_URL}/images/soluciones/digitales-og.jpg`;

const PASOS = [
  { titulo: 'Nos contás', texto: 'Qué te hace perder tiempo o ventas. No hace falta que sepas qué herramienta necesitás.' },
  { titulo: 'Te proponemos', texto: 'Qué conviene hacer, cuánto cuesta y cuánto tarda, antes de empezar.' },
  { titulo: 'La hacemos con vos', texto: 'Vas viendo los avances y los probás. Cuando está lista, la ponemos en marcha y te enseñamos a usarla.' },
];

// Datos que recibe la ventana del formulario.
const LEAD = {
  id: 'lead-web-app',
  nombre: 'Web o app a medida',
  categoria: 'desarrollo-web',
  subtitulo: 'Contanos qué necesitás',
  descripcion: '',
  icon: Smartphone,
  color: 'blue',
  contextoLead: 'Origen: /desarrollos',
};

/*
 * Envoltorio de AppShowcaseCard con ajustes para el catálogo:
 * - Botones de acción iguales en todas las tarjetas (alto, ancho mínimo, padding, radio rounded-xl y peso
 *   de letra); cada app conserva su color. Aplica al botón principal y al secundario.
 * - Oculta el sello "Destacada".
 * Se resuelve desde acá con variantes de Tailwind porque AppShowcaseCard lo mantiene otra parte del sitio;
 * si se edita ese componente, conviene pasar estos estilos adentro y borrar este envoltorio.
 */
const CARD_ACTION_CLASSES = [
  '[&_.mt-auto_a]:h-12 [&_.mt-auto_button]:h-12',
  '[&_.mt-auto_a]:min-w-[200px] [&_.mt-auto_button]:min-w-[200px]',
  '[&_.mt-auto_a]:justify-center [&_.mt-auto_button]:justify-center',
  '[&_.mt-auto_a]:rounded-xl [&_.mt-auto_button]:rounded-xl',
  '[&_.mt-auto_a]:px-6 [&_.mt-auto_button]:px-6',
  '[&_.mt-auto_a]:py-0 [&_.mt-auto_button]:py-0',
  '[&_.mt-auto_a]:text-sm [&_.mt-auto_button]:text-sm',
  '[&_.mt-auto_a]:font-semibold [&_.mt-auto_button]:font-semibold',
  '[&_.mt-auto_button]:flex-none',
  '[&_.mt-auto_button_svg]:h-4 [&_.mt-auto_button_svg]:w-4',
].join(' ');
const HIDE_FEATURED_BADGE_CLASS = '[&_header_.text-amber-300]:hidden';

function CatalogCard({ app, ...props }) {
  return (
    <div className={`h-full ${CARD_ACTION_CLASSES} ${HIDE_FEATURED_BADGE_CLASS}`}>
      <AppShowcaseCard app={app} {...props} />
    </div>
  );
}


const KONTROL = apps.find((app) => app.id === 'kontrol-pro');
const APPS_LISTAS = apps.filter((app) => app !== KONTROL);

const TITULO = 'text-3xl font-bold text-white md:text-4xl';
const BAJADA = 'mb-8 mt-3 max-w-2xl text-lg text-white/75';

export default function Desarrollos() {
  const [leadOpen, setLeadOpen] = useState(false);
  const [planesOpen, setPlanesOpen] = useState(false);

  // Si se llega con #apps, #a-medida, etc., baja a esa sección cuando la página ya cargó.
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return undefined;
    const timer = setTimeout(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 400);
    return () => clearTimeout(timer);
  }, [hash]);

  const contactButton = (
    <button
      type="button"
      onClick={() => setLeadOpen(true)}
      className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-300 to-violet-400 px-7 font-bold text-slate-950 transition-opacity hover:opacity-90"
    >
      Contanos qué necesitás
      <ArrowRight className="h-5 w-5" aria-hidden="true" />
    </button>
  );

  return (
    <main className="min-h-screen overflow-x-hidden bg-gradient-to-br from-slate-950 via-alenia-dark to-slate-950 pb-24 pt-12">
      <Helmet>
        <title>{SEO.title}</title>
        <meta name="description" content={SEO.description} />
        <link rel="canonical" href={`${SITE_URL}${PAGE_PATH}`} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${SITE_URL}${PAGE_PATH}`} />
        <meta property="og:title" content={SEO.title} />
        <meta property="og:description" content={SEO.description} />
        <meta property="og:image" content={OG_IMAGE_URL} />
        <meta property="og:image:width" content="1376" />
        <meta property="og:image:height" content="768" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={`${SITE_URL}${PAGE_PATH}`} />
        <meta name="twitter:title" content={SEO.title} />
        <meta name="twitter:description" content={SEO.description} />
        <meta name="twitter:image" content={OG_IMAGE_URL} />
      </Helmet>

      <div className="container mx-auto max-w-7xl space-y-24 px-6">
        <header>
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <h1 className="font-display text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-6xl">{SEO.h1}</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">
                Te hacemos la herramienta que te falta, o empezás hoy con una de nuestras apps. Mirá por dentro lo que ya
                está funcionando.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                {contactButton}
                <a
                  href="#trabajos"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-white/25 px-7 font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Ver trabajos hechos
                </a>
              </div>
            </div>
            {/* Pantallas reales, no ilustraciones */}
            <div className="relative pb-10 pr-6 sm:pr-14">
              <img
                src="/images/kontrol-pro/pantalla-dashboard.webp"
                alt="Tablero de Kontrol Pro, un sistema de gestión hecho por ALENIA"
                width={1920}
                height={1200}
                className="w-full rounded-xl border border-white/15 shadow-2xl"
              />
              <img
                src="/images/laia/app-home.jpg"
                alt="App de LaIA, una lavandería sin personal, hecha por ALENIA"
                width={456}
                height={785}
                className="absolute bottom-0 right-0 w-[26%] rounded-xl border-4 border-slate-950 shadow-2xl"
              />
            </div>
          </div>
        </header>

        <section aria-labelledby="necesidades-titulo">
          <h2 id="necesidades-titulo" className="mb-8 text-3xl font-bold text-white md:text-4xl">
            ¿Qué necesitás?
          </h2>
          <Necesidades />
        </section>

        <section id="trabajos" className="scroll-mt-24" aria-labelledby="trabajos-titulo">
          <h2 id="trabajos-titulo" className={TITULO}>
            Trabajos hechos, por dentro
          </h2>
          <p className="mb-12 mt-3 max-w-2xl text-lg text-white/75">
            Tres proyectos que están funcionando. Tocá las imágenes para ver sus pantallas.
          </p>
          <div className="space-y-20">
            {TRABAJOS.map((trabajo, i) => (
              <TrabajoDetalle
                key={trabajo.id}
                trabajo={trabajo}
                invertido={i % 2 === 1}
                onVerPlanes={trabajo.id === KONTROL.id ? () => setPlanesOpen(true) : undefined}
              />
            ))}
          </div>
        </section>

        <section id="apps" className="scroll-mt-24" aria-labelledby="apps-titulo">
          <h2 id="apps-titulo" className={TITULO}>
            Más apps listas para usar
          </h2>
          <p className={BAJADA}>
            Productos propios, como Kontrol Pro y Match Padel. Las que están en beta se usan pidiendo acceso.
          </p>
          <div className="space-y-8">
            {APPS_LISTAS.map((app, i) => (
              <CatalogCard key={app.id} app={app} wide reverse={i % 2 === 1} />
            ))}
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {productos.map((item, index) => (
              <CompactAppCard key={item.id} item={item} index={index} />
            ))}
          </div>
        </section>

        <section id="a-medida" className="scroll-mt-24" aria-labelledby="clientes-titulo">
          <h2 id="clientes-titulo" className={TITULO}>
            Hechos para clientes
          </h2>
          <p className={BAJADA}>
            Webs, tiendas y sistemas para distintos rubros. Si alguno se parece a lo que buscás, escribinos desde ahí.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {casosAMedida.map((item, index) => (
              <CompactAppCard key={item.id} item={item} index={index} variante="medida" />
            ))}
          </div>
        </section>

        <section aria-labelledby="pasos-titulo">
          <h2 id="pasos-titulo" className="mb-8 text-3xl font-bold text-white md:text-4xl">
            Cómo trabajamos
          </h2>
          <ol className="grid gap-8 md:grid-cols-3">
            {PASOS.map(({ titulo, texto }, i) => (
              <li key={titulo} className="border-t-2 border-cyan-400/60 pt-5">
                <h3 className="text-xl font-bold text-white">
                  {i + 1}. {titulo}
                </h3>
                <p className="mt-2 text-white/80">{texto}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="gratis" className="scroll-mt-24" aria-labelledby="gratis-titulo">
          <h2 id="gratis-titulo" className={TITULO}>
            Herramientas gratis
          </h2>
          <p className={BAJADA}>Para probar ahora, desde el navegador.</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {freeTools.map((tool, index) => (
              <FreeToolCard key={tool.id} tool={tool} index={index} />
            ))}
          </div>
        </section>

        <FaqSection items={FAQS.desarrollos} />

        <section className="text-center">
          <h2 className={TITULO}>¿Tenés una idea o un problema para resolver?</h2>
          <p className="mx-auto mb-8 mt-3 max-w-xl text-lg text-white/75">
            Contanos con tus palabras. Te respondemos qué haríamos, sin compromiso.
          </p>
          {contactButton}
        </section>
      </div>

      <ServiceFormModal isOpen={leadOpen} onClose={() => setLeadOpen(false)} servicio={LEAD} />
      <AppDetailModal app={KONTROL} isOpen={planesOpen} onClose={() => setPlanesOpen(false)} />
    </main>
  );
}
