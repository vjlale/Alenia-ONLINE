import { ArrowRight } from 'lucide-react';
import { OTROS_TRABAJOS, TRABAJOS } from '../../data/trabajos';
import TrabajoLink from './TrabajoLink';

/** Trabajos de ALENIA en corto: tres con imagen y el resto en una lista. Lo usan el Inicio y /soluciones. */
export default function TrabajosResumen() {
  return (
    <div>
      <ul className="grid gap-6 md:grid-cols-3">
        {TRABAJOS.map(({ id, nombre, tipo, resumen, href, portada, color }) => (
          <li key={id}>
            <TrabajoLink
              href={href}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-950/80 transition-colors hover:border-white/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <img
                src={portada.src}
                alt={portada.alt}
                width={portada.width}
                height={portada.height}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-top"
              />
              <span className="flex flex-1 flex-col p-5">
                <span className="text-sm font-semibold" style={{ color }}>
                  {tipo}
                </span>
                <span className="mt-1 text-xl font-bold text-white">{nombre}</span>
                <span className="mt-2 text-white/75">{resumen}</span>
                <span className="mt-auto inline-flex items-center gap-1 pt-4 font-semibold text-white">
                  Ver más
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </span>
            </TrabajoLink>
          </li>
        ))}
      </ul>
      <ul className="mt-6 grid gap-x-8 gap-y-4 md:grid-cols-3">
        {OTROS_TRABAJOS.map(({ nombre, texto, href }) => (
          <li key={nombre} className="border-t border-white/15 pt-4">
            <TrabajoLink href={href} className="group block">
              <span className="font-bold text-white underline-offset-4 group-hover:underline">{nombre}</span>
              <span className="mt-1 block text-white/70">{texto}</span>
            </TrabajoLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
