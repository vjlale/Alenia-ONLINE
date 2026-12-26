import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Smartphone } from 'lucide-react';

import CompactAppCard from '../components/apps/CompactAppCard';
import FaqSection from '../components/common/FaqSection';
import Necesidades from '../components/common/Necesidades';
import TrabajoDetalle from '../components/common/TrabajoDetalle';
import ServiceFormModal from '../components/forms/ServiceFormModal';
import { casosAMedida } from '../data/catalogo';
import { FAQS, SEO_PAGES } from '../data/seoPages';
import { TRABAJOS } from '../data/trabajos';

// 2026-12-26: la página se vende mostrando los trabajos hechos, en detalle, en lugar de
// describir servicios. Los textos de los trabajos están en src/data/trabajos.js.

const SITE_URL = 'https://aleniahub.com';
const PAGE_PATH = '/soluciones/digitales';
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
  contextoLead: 'Origen: /soluciones/digitales',
};

export default function SolucionesDigitales() {
  const [leadOpen, setLeadOpen] = useState(false);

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
          <Link to="/soluciones" className="mb-8 inline-flex items-center gap-2 py-2 text-sm font-medium text-cyan-300 hover:text-cyan-200">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Volver a soluciones
          </Link>
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <h1 className="font-display text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-6xl">{SEO.h1}</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">
                Contanos qué te hace perder tiempo o ventas y te hacemos la herramienta que lo resuelve. La pagás una vez y
                es tuya.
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
          <h2 id="trabajos-titulo" className="text-3xl font-bold text-white md:text-4xl">
            Trabajos hechos, por dentro
          </h2>
          <p className="mb-12 mt-3 max-w-2xl text-lg text-white/75">
            Tres proyectos que están funcionando. Tocá las imágenes para ver sus pantallas.
          </p>
          <div className="space-y-20">
            {TRABAJOS.map((trabajo, i) => (
              <TrabajoDetalle key={trabajo.id} trabajo={trabajo} invertido={i % 2 === 1} />
            ))}
          </div>
        </section>

        <section aria-labelledby="clientes-titulo">
          <h2 id="clientes-titulo" className="text-3xl font-bold text-white md:text-4xl">
            Hechos para clientes
          </h2>
          <p className="mb-8 mt-3 max-w-2xl text-lg text-white/75">
            Webs, tiendas y sistemas para distintos rubros. Si alguno se parece a lo que buscás, escribinos desde ahí.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {casosAMedida.map((item, index) => (
              <CompactAppCard key={item.id} item={item} index={index} variante="medida" />
            ))}
          </div>
          <p className="mt-8">
            <Link to="/apps" className="py-2 font-semibold text-cyan-300 underline underline-offset-4 hover:text-cyan-200">
              Ver también nuestras apps listas para usar
            </Link>
          </p>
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

        <FaqSection items={FAQS.digitales} />

        <section className="text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">¿Tenés una idea o un problema para resolver?</h2>
          <p className="mx-auto mb-8 mt-3 max-w-xl text-lg text-white/75">
            Contanos con tus palabras. Te respondemos qué haríamos, sin compromiso.
          </p>
          {contactButton}
        </section>
      </div>

      <ServiceFormModal isOpen={leadOpen} onClose={() => setLeadOpen(false)} servicio={LEAD} />
    </main>
  );
}
