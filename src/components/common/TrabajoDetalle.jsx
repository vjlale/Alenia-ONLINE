import { useState } from 'react';
import { ArrowUpRight, Check, Play } from 'lucide-react';
import TrabajoLink from './TrabajoLink';

/** Una imagen grande y miniaturas para cambiarla. */
function Visor({ nombre, imagenes, video }) {
  const medios = video ? [...imagenes, { ...video, esVideo: true }] : imagenes;
  const [activo, setActivo] = useState(0);
  const medio = medios[activo];

  return (
    <div>
      <figure>
        <div className="flex aspect-[16/11] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-slate-900">
          {medio.esVideo ? (
            <video key={medio.src} src={medio.src} poster={medio.poster} controls autoPlay muted playsInline className="h-full w-full object-contain">
              Tu navegador no puede mostrar este video.
            </video>
          ) : (
            <img
              key={medio.src}
              src={medio.src}
              alt={medio.alt}
              width={medio.width}
              height={medio.height}
              loading="lazy"
              className="h-full w-full object-contain"
            />
          )}
        </div>
        <figcaption className="mt-2 text-sm text-white/70">{medio.leyenda}</figcaption>
      </figure>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={`Imágenes de ${nombre}`}>
        {medios.map((m, i) => (
          <button
            key={m.src}
            type="button"
            onClick={() => setActivo(i)}
            aria-label={m.esVideo ? `Ver el video de ${nombre}` : `Ver: ${m.leyenda}`}
            aria-pressed={i === activo}
            className={`relative h-14 w-16 overflow-hidden rounded-lg border-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${
              i === activo ? 'border-white' : 'border-transparent opacity-70 hover:opacity-100'
            }`}
          >
            <img src={m.poster || m.src} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
            {m.esVideo && (
              <span className="absolute inset-0 flex items-center justify-center bg-black/50">
                <Play className="h-5 w-5 fill-white text-white" aria-hidden="true" />
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Pantallas de celular, todas a la vista. */
function Tira({ imagenes }) {
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {imagenes.map(({ src, alt, leyenda, width, height }) => (
        <li key={src}>
          <figure>
            <img src={src} alt={alt} width={width} height={height} loading="lazy" className="h-auto w-full rounded-xl border border-white/15" />
            <figcaption className="mt-2 text-sm text-white/70">{leyenda}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

/** Un trabajo contado completo: problema, qué hicimos y cómo quedó, con sus pantallas reales. */
export default function TrabajoDetalle({ trabajo, invertido = false, onVerPlanes }) {
  const { id, nombre, tipo, problema, hicimos, resultado, href, cta, color, imagenes, video, enTira } = trabajo;

  return (
    <article id={id} aria-labelledby={`${id}-titulo`} className="grid scroll-mt-24 items-start gap-8 lg:grid-cols-2 lg:gap-14">
      <div className={invertido ? 'lg:order-2' : ''}>
        {enTira ? <Tira imagenes={imagenes} /> : <Visor nombre={nombre} imagenes={imagenes} video={video} />}
      </div>

      <div>
        <p className="font-semibold" style={{ color }}>
          {tipo}
        </p>
        <h3 id={`${id}-titulo`} className="mt-1 text-3xl font-bold text-white md:text-4xl">
          {nombre}
        </h3>
        <h4 className="mt-6 font-bold text-white">El problema</h4>
        <p className="mt-1 text-white/80">{problema}</p>
        <h4 className="mt-5 font-bold text-white">Qué hicimos</h4>
        <ul className="mt-2 space-y-2">
          {hicimos.map((item) => (
            <li key={item} className="flex gap-3 text-white/80">
              <Check className="mt-1 h-4 w-4 shrink-0" style={{ color }} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <h4 className="mt-5 font-bold text-white">Cómo quedó</h4>
        <p className="mt-1 text-white/80">{resultado}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <TrabajoLink
            href={href}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/25 px-5 font-semibold text-white transition-colors hover:bg-white/10"
          >
            {cta}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </TrabajoLink>
          {onVerPlanes && (
            <button
              type="button"
              onClick={onVerPlanes}
              className="inline-flex min-h-[48px] items-center rounded-xl px-5 font-semibold text-slate-950 transition-opacity hover:opacity-90"
              style={{ backgroundColor: color }}
            >
              Ver planes
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
