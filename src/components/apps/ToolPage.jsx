import { Helmet } from 'react-helmet-async';
import { SEO_PAGES } from '../../data/seoPages';

/** Página de una herramienta gratuita: título y descripción propios para Google, y margen. */
export default function ToolPage({ path, children }) {
  const seo = SEO_PAGES.find((p) => p.path === path);
  return (
    <main className="container mx-auto max-w-5xl px-4 py-10 md:py-16">
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <link rel="canonical" href={`https://aleniahub.com${path}`} />
      </Helmet>
      {children}
    </main>
  );
}
