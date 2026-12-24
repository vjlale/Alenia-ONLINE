import { Helmet } from 'react-helmet-async'
import { PRIVACY_SECTIONS, PRIVACY_UPDATED } from '../data/privacyPolicy'
import { SEO_PAGES } from '../data/seoPages'
import { openCookieBanner } from '../services/cookieConsent'

const SEO = SEO_PAGES.find((p) => p.path === '/politica-privacidad')

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-alenia-dark to-slate-900 py-16 md:py-20">
      <Helmet>
        <title>{SEO.title}</title>
        <meta name="description" content={SEO.description} />
        <link rel="canonical" href="https://aleniahub.com/politica-privacidad" />
      </Helmet>
      <article className="container mx-auto max-w-3xl px-6 text-slate-300 leading-relaxed">
        <h1 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-3">{SEO.h1}</h1>
        <p className="text-sm text-slate-400 mb-8">Última actualización: {PRIVACY_UPDATED}</p>
        <p className="text-lg">{SEO.summary}</p>

        {PRIVACY_SECTIONS.map((section) => (
          <section key={section.title} className="mt-10">
            <h2 className="text-2xl font-bold text-white mb-3">{section.title}</h2>
            {section.body.map((text) => (
              <p key={text} className="mb-3 break-words">{text}</p>
            ))}
            {section.list && (
              <ul className="mb-3 list-disc space-y-2 pl-5 marker:text-alenia-primary">
                {section.list.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
            {section.after?.map((text) => <p key={text} className="mb-3">{text}</p>)}
          </section>
        ))}

        <button
          type="button"
          onClick={openCookieBanner}
          className="mt-10 min-h-[48px] rounded-xl border border-alenia-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-alenia-primary/10"
        >
          Cambiar mi elección de cookies
        </button>
      </article>
    </main>
  )
}
