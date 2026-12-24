import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import analyticsService from '../../services/analyticsService'
import { onOpenCookieBanner, readConsent, saveConsent } from '../../services/cookieConsent'

/** Aviso de cookies: sin aceptar, no se carga ninguna herramienta de medición. */
export default function CookieBanner() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const consent = readConsent()
    if (consent) analyticsService.setConsent(consent.analytics)
    else setOpen(true)
    return onOpenCookieBanner(() => setOpen(true))
  }, [])

  const choose = (analytics) => {
    saveConsent(analytics)
    analyticsService.setConsent(analytics)
    setOpen(false)
  }

  if (!open) return null

  return (
    <div
      id="cookie-banner"
      role="region"
      aria-label="Aviso de cookies"
      className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-700 p-4 z-50"
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
        <p className="text-sm text-gray-300">
          Usamos cookies para saber cuántas personas visitan el sitio y mejorarlo.{' '}
          <Link to="/politica-privacidad" className="text-alenia-primary underline underline-offset-2">
            Más información
          </Link>
        </p>
        <div className="flex gap-2 flex-shrink-0">
          <button
            type="button"
            onClick={() => choose(false)}
            className="min-h-[44px] px-4 py-2 text-sm bg-gray-600 text-white rounded hover:bg-gray-500 transition-colors"
          >
            Solo esenciales
          </button>
          <button
            type="button"
            onClick={() => choose(true)}
            className="min-h-[44px] px-4 py-2 text-sm font-semibold bg-alenia-primary text-black rounded hover:bg-white transition-colors"
          >
            Aceptar todas
          </button>
        </div>
      </div>
    </div>
  )
}
