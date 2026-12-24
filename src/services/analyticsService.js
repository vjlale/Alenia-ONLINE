import { GA_MEASUREMENT_ID } from '../config/analytics'

// Google Analytics 4, solo si la persona aceptó las cookies de medición.
// Antes de aceptar (o si elige "Solo esenciales") no se descarga nada de Google.
//
// Las visitas a cada página las cuenta GA solo: su "medición mejorada" detecta los cambios
// de ruta de React. No hay que mandar page_view a mano porque se contarían dos veces.

const CONSENT_DENIED = {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
}

let loaded = false
let allowed = false

function gtag() {
  // gtag.js necesita el objeto `arguments`, no un array.
  window.dataLayer.push(arguments)
}

function load() {
  loaded = true
  window.dataLayer = window.dataLayer || []
  window.gtag = gtag
  gtag('consent', 'default', CONSENT_DENIED)
  gtag('consent', 'update', { analytics_storage: 'granted' })
  gtag('js', new Date())
  gtag('config', GA_MEASUREMENT_ID)

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
  document.head.appendChild(script)

  // Clics en cualquier botón de WhatsApp: es la consulta que más importa medir.
  document.addEventListener('click', (e) => {
    const link = e.target instanceof Element && e.target.closest('a[href*="wa.me/"]')
    if (link) analyticsService.trackEvent('whatsapp_click', { page_path: window.location.pathname })
  })
}

function deleteAnalyticsCookies() {
  const root = window.location.hostname.split('.').slice(-2).join('.')
  document.cookie
    .split(';')
    .map((c) => c.split('=')[0].trim())
    .filter((name) => name === '_ga' || name.startsWith('_ga_'))
    .forEach((name) => {
      document.cookie = `${name}=; Max-Age=0; path=/`
      document.cookie = `${name}=; Max-Age=0; path=/; domain=.${root}`
    })
}

const analyticsService = {
  setConsent(accepted) {
    allowed = Boolean(accepted && GA_MEASUREMENT_ID)
    if (GA_MEASUREMENT_ID) window[`ga-disable-${GA_MEASUREMENT_ID}`] = !allowed
    if (allowed && !loaded) load()
    else if (loaded) gtag('consent', 'update', { analytics_storage: allowed ? 'granted' : 'denied' })
    if (!allowed) deleteAnalyticsCookies()
  },
  trackEvent(name, params = {}) {
    if (allowed) gtag('event', name, params)
  },
}

export default analyticsService
