import seoService from './services/seoService';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useEffect, lazy } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import Header from './components/common/Header'
import Footer from './components/common/Footer'
import LoadingSpinner from './components/common/LoadingSpinner'
import LazyLoadErrorBoundary from './components/common/LazyLoadErrorBoundary'
import LazyRoute from './components/common/LazyRoute'
import ScrollToTop from './components/common/ScrollToTop'
import ScrollProgress from './components/common/ScrollProgress'
import CursorFollower from './components/common/CursorFollower'
import PageTransition from './components/common/PageTransition'
import CookieBanner from './components/common/CookieBanner'

// Componentes principales (no lazy para mejor UX inicial)
import Home from './pages/Home'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

// Lazy loaded components para optimización de performance
const Blog = lazy(() => import('./pages/Blog'));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'));
const Desarrollos = lazy(() => import('./pages/Desarrollos'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const SolucionLevels = lazy(() => import('./pages/SolucionLevels'));
const Automatizaciones = lazy(() => import('./pages/Automatizaciones'));
const KontrolPlusLanding = lazy(() => import('./pages/KontrolPlusLanding'));
const ROICalculator = lazy(() => import('./components/apps/ROICalculator'));
const AutomationSimulator = lazy(() => import('./components/apps/AutomationSimulator'));
const PicShopEmbed = lazy(() => import('./components/apps/PicShopEmbed'));
const PlayPadelLanding = lazy(() => import('./pages/PlayPadelLanding'));
const IStreemLanding = lazy(() => import('./pages/IStreemLanding'));
const SolucionesHub = lazy(() => import('./pages/SolucionesHub'));
const LaiaHistoria = lazy(() => import('./pages/LaiaHistoria'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));

import './styles/globals.css'

// Componente principal de la aplicación
function AppContent() {
  useEffect(() => {
    // Precarga la imagen principal
    seoService.preloadCriticalResources();

    // Prefetch inteligente de rutas lazy críticas durante el idle time
    const prefetchRoutes = () => {
      const routes = [
        () => import('./pages/Blog'),
        () => import('./pages/Desarrollos'),
        () => import('./pages/Contact')
      ];

      if ('requestIdleCallback' in window) {
        requestIdleCallback(() => {
          routes.forEach(route => route().catch(() => {}));
        }, { timeout: 2000 });
      } else {
        // Fallback: prefetch después de un delay
        setTimeout(() => {
          routes.forEach(route => route().catch(() => {}));
        }, 2000);
      }
    };

    // Prefetch cuando el usuario está inactivo
    const timer = setTimeout(prefetchRoutes, 2000);

    // Prefetch en hover de links de navegación
    const handleLinkHover = (e) => {
      if (e.target.tagName === 'A') {
        const href = e.target.getAttribute('href');
        if (href === '/blog') import('./pages/Blog').catch(() => {});
        if (href?.startsWith('/desarrollos')) import('./pages/Desarrollos').catch(() => {});
        if (href === '/contacto') import('./pages/Contact').catch(() => {});
      }
    };

    document.addEventListener('mouseover', handleLinkHover, { passive: true });

    return () => {
      clearTimeout(timer);
      document.removeEventListener('mouseover', handleLinkHover);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-alenia-dark">
      {/* El schema Organization/WebSite/FAQ va en el HTML estático (scripts/prerender-seo.mjs). */}
      <ScrollToTop />
      <ScrollProgress />
      <CursorFollower />
      <Header />
      <PageTransition>
        <Routes>
          {/* Rutas principales (no lazy para mejor UX inicial) */}
          <Route path="/" element={<Home />} />
          <Route path="/contacto" element={<Contact />} />
          
          {/* Rutas con lazy loading optimizado */}
          <Route path="/blog" element={<LazyRoute component={Blog} />} />
          <Route path="/blog/:slug" element={<LazyRoute component={BlogPostPage} />} />
          <Route path="/desarrollos" element={<LazyRoute component={Desarrollos} />} />
          {/* /apps y /soluciones/digitales se unieron en /desarrollos; /soluciones es un bloque del Inicio. */}
          <Route path="/apps" element={<Navigate to="/desarrollos" replace />} />
          {/* Dirección vieja del catálogo de desarrollos a medida */}
          <Route path="/desarrollos-ia" element={<Navigate to="/desarrollos#a-medida" replace />} />
          <Route path="/apps/calculadora-roi" element={<LazyRoute component={ROICalculator} />} />
          <Route path="/apps/simulador-automatizaciones" element={<LazyRoute component={AutomationSimulator} />} />
          {/* Herramientas de marketing retiradas: redirigen al catálogo */}
          <Route path="/apps/analizador-competencia" element={<Navigate to="/desarrollos#gratis" replace />} />
          <Route path="/apps/generador-hashtags" element={<Navigate to="/desarrollos#gratis" replace />} />
          <Route path="/apps/optimizador-seo" element={<Navigate to="/desarrollos#gratis" replace />} />
          <Route path="/apps/picshop" element={<LazyRoute component={PicShopEmbed} />} />

          <Route path="/soluciones" element={<Navigate to="/#soluciones" replace />} />
          <Route path="/soluciones/hub" element={<LazyRoute component={SolucionesHub} />} />
          <Route path="/soluciones/digitales" element={<Navigate to="/desarrollos" replace />} />
          <Route path="/soluciones/desarrollo-apps" element={<Navigate to="/desarrollos" replace />} />
          {/* Servicios retirados: redirigen a soluciones */}
          <Route path="/soluciones/marketing-ia" element={<Navigate to="/#soluciones" replace />} />
          <Route path="/soluciones/consultoria-ia" element={<Navigate to="/#soluciones" replace />} />
          <Route path="/soluciones/analisis-datos" element={<Navigate to="/#soluciones" replace />} />
          <Route path="/soluciones/ciberseguridad" element={<Navigate to="/#soluciones" replace />} />
          <Route path="/soluciones/:categoria" element={<LazyRoute component={SolucionLevels} />} />
          <Route path="/soluciones/detalle/:id" element={<LazyRoute component={ServiceDetail} />} />
          <Route path="/automatizaciones" element={<LazyRoute component={Automatizaciones} />} />
          <Route path="/kontrol-plus" element={<LazyRoute component={KontrolPlusLanding} />} />
          <Route path="/play-padel" element={<LazyRoute component={PlayPadelLanding} />} />
          <Route path="/apps/i-streem" element={<LazyRoute component={IStreemLanding} />} />
          <Route path="/casos/laia" element={<LazyRoute component={LaiaHistoria} />} />
          <Route path="/laia" element={<Navigate to="/casos/laia" replace />} />
          <Route path="/politica-privacidad" element={<LazyRoute component={PrivacyPolicy} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </PageTransition>
      <Footer />
      <CookieBanner />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter future={{ v7_relativeSplatPath: true }}>
      <HelmetProvider>
        <AppContent />
      </HelmetProvider>
    </BrowserRouter>
  );
}

export default App;