// Elección de cookies de la persona, guardada en su propio navegador.
const STORAGE_KEY = 'cookie_consent'
const OPEN_EVENT = 'alenia:elegir-cookies'

export function readConsent() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY))
  } catch {
    return null
  }
}

export function saveConsent(analytics) {
  const consent = { essential: true, analytics, marketing: false }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(consent))
  } catch {
    /* navegación privada sin almacenamiento: se vuelve a preguntar la próxima vez */
  }
  return consent
}

/** Vuelve a mostrar el aviso de cookies (botón de la política de privacidad). */
export const openCookieBanner = () => window.dispatchEvent(new Event(OPEN_EVENT))

export function onOpenCookieBanner(callback) {
  window.addEventListener(OPEN_EVENT, callback)
  return () => window.removeEventListener(OPEN_EVENT, callback)
}
