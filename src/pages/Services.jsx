import { motion } from 'framer-motion';
import {
  ArrowRight,
  Cpu,
  Network,
  Smartphone,
  Bot,
  ExternalLink,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useState } from 'react';
import { soluciones } from '../data/solucionesData';
import ServiceFormModal from '../components/forms/ServiceFormModal';
import ScrollReveal from '../components/common/ScrollReveal';
import AnimatedGradient from '../components/common/AnimatedGradient';
import Necesidades from '../components/common/Necesidades';
import TrabajosResumen from '../components/common/TrabajosResumen';
import { OG_IMAGE } from '../config/brand';

const SEO_TITLE = 'Soluciones | ALENIA - Automatización a medida, apps y webs';
const SEO_DESCRIPTION =
  'Traenos el desafío y lo automatizamos: soluciones a medida con hardware, software e IA. También desarrollamos apps, software y webs a medida.';

// Con qué resuelve ALENIA HUB cada desafío (capacidades, no un paquete)
const hubModules = [
  { icon: Cpu, title: 'Hardware a medida', text: 'Placas, sensores y conexiones para que tus equipos trabajen solos.' },
  { icon: Smartphone, title: 'Software a medida', text: 'Apps, pantallas y paneles pensados para tu operación.' },
  { icon: Bot, title: 'IA aplicada', text: 'Asistentes que atienden, avisan y resuelven a cualquier hora.' },
  { icon: Network, title: 'Integraciones', text: 'Lo nuevo conectado con los equipos y sistemas que ya usás.' },
];

const rubros = ['Locales que atienden solos', 'Equipos que se activan sin una persona', 'Atención con IA', 'Ideas que todavía no existen'];

function Services() {
  const [selectedService, setSelectedService] = useState(null);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const automatizacion = soluciones.find((s) => s.categoria === 'automatizacion');

  const handleServiceFormSubmit = (formData) => {
    console.log('Formulario de servicio enviado:', formData);
  };

  const openServiceForm = (servicio) => {
    setSelectedService(servicio);
    setIsFormModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-alenia-dark to-slate-900 py-20">
      <Helmet>
        <title>{SEO_TITLE}</title>
        <meta name="description" content={SEO_DESCRIPTION} />
        <link rel="canonical" href="https://aleniahub.com/soluciones" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://aleniahub.com/soluciones" />
        <meta property="og:title" content={SEO_TITLE} />
        <meta property="og:description" content={SEO_DESCRIPTION} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://aleniahub.com/soluciones" />
        <meta property="twitter:title" content={SEO_TITLE} />
        <meta property="twitter:description" content={SEO_DESCRIPTION} />
        <meta property="twitter:image" content={OG_IMAGE} />
      </Helmet>

      <div className="container mx-auto px-6">
        {/* Encabezado */}
        <ScrollReveal direction="up" delay={0.2}>
          <div className="text-center mb-16">
            <span className="inline-block mb-6 px-4 py-1.5 rounded-full text-sm font-semibold text-green-300 bg-green-500/10 ring-1 ring-green-400/30">
              Automatización, webs y apps
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-extrabold mb-6">
              <AnimatedGradient
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: 'linear-gradient(-45deg, #00ff88 0%, #22d3ee 35%, #a78bfa 70%, #ff4d8d 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  color: 'transparent',
                }}
              >
                Nuestras Soluciones
              </AnimatedGradient>
            </h1>
            <p className="text-xl text-alenia-light/80 max-w-3xl mx-auto leading-relaxed">
              Hay dos formas de trabajar con nosotros. Si querés que tu local o tus máquinas funcionen
              solos, es ALENIA HUB. Si necesitás una web, una tienda o un sistema, son webs y apps a medida.
            </p>
          </div>
        </ScrollReveal>

        {/* ALENIA HUB: soluciones a medida */}
        <ScrollReveal direction="up" delay={0.3}>
          <section
            aria-labelledby="hub-heading"
            className="relative mb-20 rounded-3xl border-2 border-green-400/60 bg-slate-900/70 p-8 md:p-12 overflow-hidden shadow-[0_0_40px_rgba(34,197,94,0.15)]"
          >
            <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-green-500/10 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

            <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-start">
              <div>
                <span className="text-xs uppercase tracking-widest font-bold text-green-300">
                  Soluciones a medida
                </span>
                <h2 id="hub-heading" className="mt-2 text-3xl md:text-4xl font-bold text-white">
                  ALENIA HUB
                </h2>
                <p className="mt-2 text-lg font-semibold text-green-300">
                  Traenos el desafío. Nosotros lo automatizamos.
                </p>
                <p className="mt-4 text-gray-300 leading-relaxed">
                  Desarrollamos soluciones con inteligencia: hardware, software e IA diseñados para
                  tu negocio. No es un paquete armado: partimos de tu idea y construimos lo que hace
                  falta.
                </p>

                <div className="mt-6 rounded-xl border border-cyan-400/30 bg-cyan-500/5 p-4">
                  <p className="text-sm text-cyan-200 font-semibold">Caso real: LaIA</p>
                  <p className="mt-1 text-sm text-gray-300">
                    Nos pidieron una lavandería que funcione sola, 24/7 y sin personal. La
                    desarrollamos a medida, del local vacío a la apertura en 69 días.
                  </p>
                  <a
                    href="https://applaia.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-sm text-cyan-300 hover:text-cyan-200"
                  >
                    Conocé LaIA <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {rubros.map((rubro) => (
                    <span key={rubro} className="px-3 py-1 rounded-full text-xs text-gray-300 bg-slate-800 border border-slate-700">
                      {rubro}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <Link
                    to="/soluciones/hub"
                    className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-green-400 to-green-500 hover:from-green-500 hover:to-green-600 text-black px-6 py-3 rounded-xl font-semibold transition-all"
                  >
                    Conocer ALENIA HUB
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  {automatizacion && (
                    <button
                      type="button"
                      onClick={() => openServiceForm(automatizacion)}
                      className="inline-flex items-center justify-center gap-2 border border-green-400/60 text-green-200 hover:bg-green-500/10 px-6 py-3 rounded-xl font-semibold transition-all"
                    >
                      Contanos tu desafío
                    </button>
                  )}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {hubModules.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="rounded-xl bg-slate-800/70 border border-slate-700 p-5 hover:border-green-400/50 transition-colors">
                    <Icon className="w-7 h-7 text-green-400 mb-3" />
                    <h3 className="text-lg text-white font-semibold">{title}</h3>
                    <p className="mt-1 text-sm text-gray-400">{text}</p>
                  </div>
                ))}
                <p className="sm:col-span-2 text-xs text-gray-500">
                  Cada proyecto se evalúa y se diseña desde cero.
                </p>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Webs y apps: la otra línea, con el mismo peso que ALENIA HUB */}
        <section aria-labelledby="digitales-heading" className="mb-20 rounded-3xl border-2 border-cyan-400/60 bg-slate-900/70 p-8 md:p-12">
          <h2 id="digitales-heading" className="text-3xl md:text-4xl font-bold text-white">
            Webs y apps a medida
          </h2>
          <p className="mt-2 mb-8 max-w-2xl text-lg text-gray-300">
            Si lo que necesitás pasa en una pantalla, es por acá. ¿Con cuál de estas te identificás?
          </p>
          <Necesidades />
          <Link
            to="/soluciones/digitales"
            className="mt-8 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-500 hover:to-cyan-600 text-black px-6 py-3 rounded-xl font-semibold transition-all"
          >
            Ver webs y apps que hicimos
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>

        <section aria-labelledby="trabajos-heading" className="mb-16">
          <h2 id="trabajos-heading" className="text-3xl md:text-4xl font-bold text-white mb-8">
            Lo que ya hicimos
          </h2>
          <TrabajosResumen />
        </section>

        {/* Llamado final */}
        <ScrollReveal delay={0.4} direction="up">
          <div className="text-center mt-20">
            <div className="glass-advanced bg-gradient-to-r from-alenia-primary/10 to-alenia-secondary/10 rounded-2xl p-8 md:p-12 border border-alenia-primary/30 max-w-4xl mx-auto relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-animated opacity-5 pointer-events-none" />
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 relative z-10">
                ¿Qué querés automatizar?
              </h3>
              <p className="text-alenia-light/70 mb-8 text-lg relative z-10">
                Contanos la idea, aunque todavía no esté definida. La evaluamos y te proponemos
                un alcance.
              </p>
              <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.98 }} className="relative z-10">
                <Link
                  to="/contacto"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-alenia-primary to-alenia-secondary text-alenia-dark px-8 py-4 rounded-xl font-semibold glow-btn transition-all duration-300 group"
                >
                  Hablar con ALENIA
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </div>
          </div>
        </ScrollReveal>
      </div>

      <ServiceFormModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        servicio={selectedService}
        onSubmit={handleServiceFormSubmit}
      />
    </div>
  );
}

export default Services;
