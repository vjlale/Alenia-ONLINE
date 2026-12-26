import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, X, Cpu, Smartphone, Bot, Network, LayoutGrid } from 'lucide-react';
import { useState } from 'react';
import emailJSService from '../services/emailJSService';
import analyticsService from '../services/analyticsService';
import NeuralExperience from '../components/landing/NeuralExperience';
import NodeNetworkBackground from '../components/common/NodeNetworkBackground';
import { Helmet } from 'react-helmet-async';
import FaqSection from '../components/common/FaqSection';
import TrabajosResumen from '../components/common/TrabajosResumen';
import { FAQS, SEO_PAGES } from '../data/seoPages';
import { BRAND_LOGOS, OG_IMAGE, OG_IMAGE_WIDTH, OG_IMAGE_HEIGHT } from '../config/brand'

const HOME_SEO = SEO_PAGES.find((p) => p.path === '/');

const LINEAS = [
  {
    titulo: 'ALENIA HUB',
    texto: 'Automatización a medida: locales, máquinas y procesos que funcionan solos, con hardware y software hechos para tu negocio.',
    href: '/soluciones/hub',
    cta: 'Conocer ALENIA HUB',
    icon: Cpu,
    color: 'text-green-400',
  },
  {
    titulo: 'Webs y apps a medida',
    texto: 'Webs, tiendas online y sistemas para que te encuentren, vendas por internet u ordenes tu negocio.',
    href: '/desarrollos',
    cta: 'Ver trabajos hechos',
    icon: Smartphone,
    color: 'text-cyan-300',
  },
  {
    titulo: 'Apps listas para usar',
    texto: 'Productos propios para comercios, clubes de pádel, shows y tiendas online. Los empezás a usar hoy.',
    href: '/desarrollos#apps',
    cta: 'Ver las apps',
    icon: LayoutGrid,
    color: 'text-violet-300',
  },
];

export default function Home() {
  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    rubro: '',
    mensaje: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Formatear datos para EmailJS (template general)
      const emailData = {
        nombre: formData.nombre,
        email: formData.email,
        telefono: 'No especificado',
        empresa: formData.rubro || 'No especificada',
        // El rubro va también en el mensaje: es lo que siempre llega en el email.
        descripcion: `${formData.mensaje}\n\nRubro: ${formData.rubro}`.trim(),
        servicio_nombre: 'Consultoría Estratégica',
        categoria: 'consultoria-general'
      };

      const result = await emailJSService.sendServiceForm(emailData, { categoria: 'consultoria-general' });
      
      if (result.success) {
        setSubmitStatus('success');
        analyticsService.trackEvent('generate_lead', { form: 'consultoria' });
        setFormData({ nombre: '', email: '', rubro: '', mensaje: '' });
        console.log('✅ Email de consultoría enviado exitosamente');
        setTimeout(() => {
          setShowModal(false);
          setSubmitStatus(null);
        }, 2000);
      } else {
        setSubmitStatus('error');
        console.error('❌ Error enviando email de consultoría:', result.error);
      }
    } catch (error) {
      setSubmitStatus('error');
      console.error('❌ Error en envío de consultoría:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="relative font-inter bg-brand-primary box-shadow-brand">
      <Helmet>
        <title>{HOME_SEO.title}</title>
        <meta name="description" content={HOME_SEO.description} />
        <link rel="canonical" href="https://aleniahub.com/" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://aleniahub.com/" />
        <meta property="og:title" content={HOME_SEO.title} />
        <meta property="og:description" content={HOME_SEO.description} />
  <meta property="og:image" content={OG_IMAGE} />
  <meta property="og:image:alt" content="ALENIA - Resultados con Inteligencia" />
  <meta property="og:image:width" content={String(OG_IMAGE_WIDTH)} />
  <meta property="og:image:height" content={String(OG_IMAGE_HEIGHT)} />
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://aleniahub.com/" />
        <meta property="twitter:title" content={HOME_SEO.title} />
        <meta property="twitter:description" content={HOME_SEO.description} />
  <meta property="twitter:image" content={OG_IMAGE} />
  <meta property="twitter:image:alt" content="ALENIA - Resultados con Inteligencia" />
      </Helmet>
      
      {/* Primera pantalla: la red neuronal, sin texto encima */}
      <NeuralExperience nextId="contenido-principal" />

      <section className="relative overflow-hidden bg-black">
        <NodeNetworkBackground particleCount={60} maxConnectionDistance={180} />
        <div className="container relative z-10 mx-auto space-y-24 px-6 py-20">

          {/* Qué hace ALENIA: el texto que antes tapaba la animación */}
          <div id="contenido-principal" className="mx-auto max-w-5xl scroll-mt-24 text-center">
            <img src={BRAND_LOGOS.lockupFull} alt="ALENIA" width={1080} height={540} className="mx-auto mb-8 h-auto w-52 md:w-64" />
            <p className="text-balance font-display text-4xl font-extrabold leading-tight text-white md:text-6xl md:leading-tight">
              Venimos a cambiar las reglas del juego: no pagues más suscripciones por mes
            </p>
            <h1 className="mt-8 text-balance text-2xl font-bold !leading-snug text-alenia-primary md:text-3xl">{HOME_SEO.h1}</h1>
            <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-white/85">{HOME_SEO.summary}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
              <Link
                to="/contacto"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-400 to-green-500 px-8 py-3 font-bold text-black transition-colors hover:from-green-300 hover:to-green-400"
              >
                Contanos tu proyecto
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/desarrollos"
                className="inline-flex min-h-[52px] items-center justify-center rounded-xl border-2 border-cyan-500 bg-black/40 px-8 py-3 font-bold text-white transition-colors hover:bg-cyan-500/15"
              >
                Ver lo que hicimos
              </Link>
            </div>
          </div>

          <section id="soluciones" aria-labelledby="home-soluciones" className="mx-auto max-w-6xl scroll-mt-32">
            <h2 id="home-soluciones" className="mb-8 text-3xl font-bold text-white md:text-4xl">
              Nuestras soluciones
            </h2>
            <ul className="grid gap-6 md:grid-cols-3">
              {LINEAS.map(({ titulo, texto, href, cta, icon: Icon, color }) => (
                <li key={href}>
                  <Link
                    to={href}
                    className="group flex h-full flex-col rounded-2xl border border-white/10 bg-slate-950/80 p-6 transition-colors hover:border-white/30"
                  >
                    <Icon className={`h-8 w-8 ${color}`} aria-hidden="true" />
                    <h3 className="mt-4 text-2xl font-bold text-white">{titulo}</h3>
                    <p className="mt-2 text-white/80">{texto}</p>
                    <span className={`mt-auto inline-flex items-center gap-1 pt-5 font-semibold ${color}`}>
                      {cta}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="home-trabajos" className="mx-auto max-w-6xl">
            <h2 id="home-trabajos" className="mb-3 text-3xl font-bold text-white md:text-4xl">
              Lo que ya hicimos
            </h2>
            <p className="mb-8 max-w-2xl text-lg text-white/75">
              Proyectos hechos por ALENIA que están funcionando.{' '}
              <Link to="/desarrollos#trabajos" className="font-semibold text-cyan-300 underline underline-offset-4 hover:text-cyan-200">
                Miralos por dentro
              </Link>
              .
            </p>
            <TrabajosResumen />
          </section>

          {/* ALENIA HUB – Automatización de máquinas */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="glass-advanced rounded-2xl p-6 md:p-10 border border-green-400/30 overflow-hidden">
              <span className="text-xs uppercase tracking-widest font-bold text-green-300">ALENIA HUB</span>
              <h2 className="mt-2 text-3xl md:text-4xl font-bold text-white mb-3">
                Traenos el desafío. Nosotros lo automatizamos.
              </h2>
              <p className="text-white/90 text-lg mb-6">
                Desarrollamos soluciones con inteligencia: hardware, software e IA diseñados para tu negocio. Así resolvimos LaIA, una lavandería que funciona sola las 24&nbsp;h.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {[
                  { icon: Cpu, text: 'Hardware a medida' },
                  { icon: Smartphone, text: 'Software a medida' },
                  { icon: Bot, text: 'IA aplicada' },
                  { icon: Network, text: 'Integraciones con lo que ya usás' }
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-3 text-white/90">
                    <item.icon className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/soluciones/hub"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-gradient-to-r from-green-400 to-green-500 hover:from-green-500 hover:to-green-600 text-black px-6 py-3 rounded-xl font-semibold transition-all"
                >
                  Conocer ALENIA HUB
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/casos/laia"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-white/20 text-white hover:bg-white/5 px-6 py-3 rounded-xl font-semibold transition-colors"
                >
                  Ver el caso LaIA
                </Link>
              </div>
            </div>
          </motion.section>

          {/* Prueba: el caso LaIA en números */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
            aria-labelledby="home-prueba"
          >
            <div className="glass-advanced rounded-2xl p-6 md:p-10 border border-white/10">
              <h2 id="home-prueba" className="text-2xl md:text-3xl font-bold text-white mb-6">
                LaIA, hecha por ALENIA
              </h2>
              <dl className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { n: '69', label: 'días hasta abrir' },
                  { n: '24 h', label: 'abierta, sin personal' },
                  { n: '470', label: 'pagos reales en septiembre' },
                  { n: '45%', label: 'de los clientes volvió' }
                ].map((stat) => (
                  <div key={stat.label} className="rounded-xl border border-alenia-primary/20 bg-white/5 p-4">
                    <dt className="sr-only">{stat.label}</dt>
                    <dd>
                      <span className="block text-3xl font-extrabold text-white">{stat.n}</span>
                      <span className="block text-sm text-white/75">{stat.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.section>

          {/* Manifesto – Cambio de Reglas */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="glass-advanced rounded-2xl p-6 md:p-12 border border-alenia-primary/20 text-center">
              <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-3">
                Tu desarrollo a medida, sin pagos mensuales.
              </h2>
              <p className="text-xl md:text-2xl text-alenia-primary font-semibold">
                Pagás una vez. Tenés tu sistema. Para siempre.
              </p>
              <p className="mt-4 text-white/75">
                Nuestras apps listas para usar, como Kontrol Pro o i-Streem, tienen su propio plan.
              </p>
            </div>
          </motion.section>

          <FaqSection items={FAQS.home} />

          {/* CTA Final */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="glass-advanced rounded-2xl p-8 md:p-12 border border-alenia-primary/20 text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                ¿Listo para cambiar las reglas?
              </h2>
              <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                Contanos qué querés automatizar y te decimos cómo lo haríamos.
              </p>
              <motion.button
                onClick={() => setShowModal(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-bold px-8 py-4 rounded-xl hover:shadow-lg transition-all duration-300 flex items-center gap-2 justify-center mx-auto"
              >
                Agendar Consultoría
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.section>

        </div>
      </section>

      {/* Modal de Formulario */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-brand-primary rounded-2xl p-8 box-shadow-card glow-btn border border-brand max-w-md w-full"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-purple-300">Agendar Consultoría</h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-white hover:text-purple-300 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  Nombre
                </label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-transparent border border-purple-300 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                  placeholder="Tu nombre completo"
                />
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-transparent border border-purple-300 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                  placeholder="tu@email.com"
                />
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  Rubro
                </label>
                <input
                  type="text"
                  name="rubro"
                  value={formData.rubro}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-transparent border border-purple-300 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                  placeholder="Tu industria o sector"
                />
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  ¿Algo más que quieras contarnos?
                </label>
                <textarea
                  name="mensaje"
                  value={formData.mensaje}
                  onChange={handleInputChange}
                  rows="4"
                  className="w-full px-4 py-3 bg-transparent border border-purple-300 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors resize-none"
                  placeholder="Cuéntanos sobre tu negocio y objetivos..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full font-bold py-4 rounded-xl transition-all duration-300 mt-6 flex items-center justify-center gap-2 ${
                  isSubmitting 
                    ? 'bg-gray-600 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-purple-500 to-green-500 hover:shadow-lg'
                } text-white`}
              >
                {isSubmitting ? 'Enviando...' : 'Enviar'}
              </button>
              
              {/* Estados de envío */}
              {submitStatus === 'success' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  className="bg-green-500/10 border border-green-500/30 text-green-300 px-4 py-3 rounded-lg flex items-center gap-2 mt-4"
                >
                  <CheckCircle className="w-5 h-5" /> ¡Consultoría agendada! Te contactaremos pronto.
                </motion.div>
              )}
              
              {submitStatus === 'error' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  className="bg-red-500/10 border border-red-500/30 text-red-300 px-4 py-3 rounded-lg flex items-center gap-2 mt-4"
                >
                  <X className="w-5 h-5" /> Error al enviar. Inténtalo de nuevo.
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      )}
    </main>
  );
}