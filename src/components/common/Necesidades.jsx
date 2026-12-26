import { Link } from 'react-router-dom';
import { NECESIDADES } from '../../data/trabajos';

/** Webs y apps explicadas desde lo que necesita la persona, no desde la tecnología. */
export default function Necesidades() {
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {NECESIDADES.map(({ id, titulo, solucion, texto, precio, detalle }) => (
        <li key={id} className="flex flex-col rounded-2xl border border-white/10 bg-slate-950/80 p-6">
          <p className="text-white/70">“{titulo}”</p>
          <h3 className="mt-2 text-2xl font-bold text-white">{solucion}</h3>
          <p className="mt-3 text-white/80">{texto}</p>
          <p className="mt-auto pt-5 font-semibold text-cyan-300">{precio}</p>
          {detalle && (
            <Link to={detalle.href} className="mt-1 inline-block py-1 text-white underline underline-offset-4 hover:text-cyan-300">
              {detalle.label}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
