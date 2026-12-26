import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Menu, X, Cpu, Github, Linkedin, Instagram } from 'lucide-react'
import { BRAND_LOGOS } from '../../config/brand'
import TrabajoLink from './TrabajoLink'

// Menú corto a propósito (2026-12-26): Desarrollos, Contacto y el botón ALENIA HUB.
// Al inicio se va con el logo; el Blog está en el pie. Los productos van solo con su logo, sin el nombre escrito.
const navigation = [
  { name: 'Desarrollos', href: '/desarrollos' },
  { name: 'Contacto', href: '/contacto' }
]

const productLogos = [
  { name: 'LaIA', href: '/casos/laia', src: '/images/laia/logo-laia-line.webp', maxWidth: 'max-w-[96px]' },
  { name: 'Kontrol Pro', href: 'https://kontrolpro.app/', src: '/images/kontrol-pro/kontrol-pro-icon.webp', maxWidth: 'max-w-[56px]' },
  { name: 'Match Padel', href: 'https://www.appmatchpadel.com/landing', src: '/images/playpadel/match-padel-logo-v2.webp', maxWidth: 'max-w-[56px]' }
]

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/vjlale', icon: Github },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/alen-ia/', icon: Linkedin },
  { name: 'Instagram', href: 'https://www.instagram.com/alen.ia_/', icon: Instagram }
]

const linkBase = 'relative whitespace-nowrap text-base font-semibold transition-all duration-300 px-2 py-1 rounded group focus-ring'
const linkActive = 'text-brand-accent bg-black/30 text-shadow-glow'
const linkIdle = 'text-slate-100/80 hover:text-brand-accent hover:bg-black/20'

const ActiveUnderline = () => (
  <motion.div
    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-alenia-primary to-alenia-accent"
    layoutId="activeTab"
    transition={{ duration: 0.3 }}
    aria-hidden="true"
  />
)

const ProductLogos = ({ className, imgClassName, onClick }) => (
  <ul className={className}>
    {productLogos.map(({ name, href, src, maxWidth }) => (
      <li key={name}>
        <TrabajoLink
          href={href}
          onClick={onClick}
          title={name}
          aria-label={href.startsWith('http') ? `${name} (se abre en otra pestaña)` : name}
          className="focus-ring flex min-h-[44px] min-w-[56px] items-center justify-center rounded transition-transform hover:scale-105"
        >
          <img src={src} alt="" className={`${imgClassName} ${maxWidth} w-auto object-contain`} />
        </TrabajoLink>
      </li>
    ))}
  </ul>
)

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  // Vuelve a la página anterior del sitio; si se entró directo a esta página, va al inicio.
  const goBack = () => (window.history.state?.idx > 0 ? navigate(-1) : navigate('/'))

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Cerrar el menú al cambiar de página
  useEffect(() => {
    setIsMenuOpen(false)
  }, [location.pathname])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <motion.header
      className={`sticky top-0 w-full z-50 glass-effect backdrop-blur-md border-b transition-all duration-300 ${
        scrolled ? 'bg-black/80 border-alenia-primary/30 shadow-glow-md' : 'bg-black/60 border-brand'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-1">
            {location.pathname !== '/' && (
              <button
                type="button"
                onClick={goBack}
                aria-label="Volver"
                title="Volver"
                className="focus-ring -ml-3 flex h-11 w-11 items-center justify-center rounded text-brand-accent"
              >
                <ArrowLeft className="h-6 w-6" aria-hidden="true" />
              </button>
            )}
            {/* Logo */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/" className="flex items-center space-x-2" aria-label="Ir a inicio - ALENIA">
                <img
                  src={BRAND_LOGOS.lockupFull}
                  alt="ALENIA"
                  className="hidden min-[400px]:block h-10 w-auto max-w-[220px] object-contain object-left"
                  width={220}
                  height={110}
                />
                <img
                  src={BRAND_LOGOS.lockupText}
                  alt="ALENIA"
                  className="min-[400px]:hidden h-9 w-auto max-w-[200px] object-contain object-left"
                  width={200}
                  height={50}
                />
              </Link>
            </motion.div>
          </div>

          {/* Navegación de escritorio */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-5">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href
              return (
                <motion.div key={item.name} whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
                  <Link
                    to={item.href}
                    className={`${linkBase} ${isActive ? linkActive : linkIdle}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.name}
                    {isActive && <ActiveUnderline />}
                    <span
                      className="absolute inset-0 rounded bg-alenia-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      aria-hidden="true"
                    />
                  </Link>
                </motion.div>
              )
            })}
            <ProductLogos className="flex items-center gap-2" imgClassName="h-8" />
          </div>

          {/* Redes y botón ALENIA HUB (escritorio) */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="hidden 2xl:flex items-center space-x-3 pr-2 border-r border-white/10">
              {socialLinks.map(({ name, href, icon: Icon }) => (
                <motion.a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  whileHover={{ scale: 1.1 }}
                  className="text-slate-100/80 hover:text-brand-accent transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/soluciones/hub"
                className="flex items-center space-x-2 whitespace-nowrap bg-brand-gradient glow-btn text-brand-secondary px-5 py-2 rounded-lg font-semibold transition-all duration-300 shadow-lg"
              >
                <Cpu className="w-4 h-4 text-brand-accent" />
                <span>ALENIA HUB</span>
              </Link>
            </motion.div>
          </div>

          {/* Botón del menú en celulares y pantallas angostas */}
          <div className="lg:hidden">
            <motion.button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="focus-ring -mr-2 flex h-11 w-11 items-center justify-center text-brand-accent"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isMenuOpen}
            >
              <AnimatePresence mode="wait">
                {isMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-6 h-6" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-6 h-6" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </nav>

      {/* Menú desplegable en celulares */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="lg:hidden glass-advanced border-t border-alenia-primary/30 bg-black/90 backdrop-blur-xl"
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.3 }}
              className="px-4 py-2 space-y-1"
            >
              {navigation.map((item, index) => {
                return (
                  <motion.div
                    key={item.name}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.1 + 0.05 * index }}
                  >
                    <Link
                      to={item.href}
                      onClick={closeMenu}
                      className={`block px-3 py-2 text-base font-semibold rounded-md transition-all duration-300 ${
                        location.pathname === item.href
                          ? 'text-brand-accent bg-black/30 text-shadow-glow'
                          : 'text-slate-100/80 hover:text-brand-accent hover:bg-black/20 hover:translate-x-2'
                      }`}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                )
              })}

              <ProductLogos className="flex items-center gap-4 px-3 py-2" imgClassName="h-10" onClick={closeMenu} />

              <Link
                to="/soluciones/hub"
                onClick={closeMenu}
                className="flex items-center space-x-2 mt-4 bg-brand-gradient glow-btn text-brand-secondary px-5 py-2 rounded-lg font-semibold text-center shadow-lg"
              >
                <Cpu className="w-4 h-4" />
                <span>ALENIA HUB</span>
              </Link>

              <div className="flex items-center space-x-4 mt-3 pb-2">
                {socialLinks.map(({ name, href, icon: Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="text-slate-100/80 hover:text-brand-accent transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default Header
