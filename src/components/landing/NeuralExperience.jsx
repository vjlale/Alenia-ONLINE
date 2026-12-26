import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ChevronDown, Pointer } from 'lucide-react';
import { NeuralNetwork } from '../../lib/NeuralNetwork';
import { useNeuralPointer } from '../../hooks/useNeuralPointer';

const FRAME_MS = 1000 / 60;

/**
 * Primera pantalla del Inicio: la red neuronal, a pantalla completa y sin texto encima.
 * Abajo quedan una ayuda corta, que se va al primer toque, y el botón para seguir.
 * `nextId` es el id de la sección que viene después.
 */
export default function NeuralExperience({ nextId }) {
  const areaRef = useRef(null);
  const canvasRef = useRef(null);
  const networkRef = useRef(null);
  const [touched, setTouched] = useState(false);
  const reduceMotion = useReducedMotion();

  const handleInteract = useCallback(() => setTouched(true), []);
  useNeuralPointer(areaRef, networkRef, handleInteract);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas.getContext('2d')) return undefined;
    const network = new NeuralNetwork(canvas);
    networkRef.current = network;

    let frame = null;
    let last = 0;
    const animate = (now) => {
      // Mismo ritmo en pantallas de 60 y de 120 Hz; tope para cuando se vuelve de otra pestaña.
      const step = last ? Math.min((now - last) / FRAME_MS, 3) : 1;
      last = now;
      network.update(step);
      network.draw();
      frame = requestAnimationFrame(animate);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      last = 0;
    };

    const onResize = new ResizeObserver(() => {
      network.resize();
      network.draw();
    });
    onResize.observe(canvas);

    // Con "menos movimiento" activado en el equipo, la red queda quieta.
    // Fuera de la pantalla tampoco se anima, para no gastar batería.
    let visibility;
    if (!reduceMotion) {
      visibility = new IntersectionObserver(([entry]) => {
        stop();
        if (entry.isIntersecting) frame = requestAnimationFrame(animate);
      });
      visibility.observe(canvas);
    }

    return () => {
      stop();
      onResize.disconnect();
      visibility?.disconnect();
      networkRef.current = null;
    };
  }, [reduceMotion]);

  // Hasta el primer toque, del centro sale cada tanto una onda suave: muestra que la red responde.
  useEffect(() => {
    if (touched || reduceMotion) return undefined;
    const demo = setInterval(() => {
      const network = networkRef.current;
      if (network && !document.hidden) network.fire(network.width / 2, network.height * 0.42, 0.45);
    }, 2600);
    return () => clearInterval(demo);
  }, [touched, reduceMotion]);

  const goNext = () => {
    document.getElementById(nextId)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <section
      ref={areaRef}
      aria-label="Red neuronal interactiva"
      data-own-pointer
      className="relative h-[calc(100svh-4rem)] min-h-[420px] w-full cursor-none touch-manipulation select-none overflow-hidden bg-[radial-gradient(ellipse_at_center,#0b1030_0%,#04050d_60%,#000_100%)] [-webkit-touch-callout:none]"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />

      {/* Señal de «tocá acá»: se va con el primer toque. */}
      <div
        className={`pointer-events-none absolute left-1/2 top-[42%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3 transition-opacity duration-700 ${
          touched || reduceMotion ? 'opacity-0' : 'opacity-100'
        }`}
        aria-hidden="true"
      >
        <span className="relative flex h-16 w-16 items-center justify-center">
          <span className="touch-hint__ring absolute inset-0 rounded-full border border-cyan-300/70" />
          <span className="touch-hint__ring touch-hint__ring--late absolute inset-0 rounded-full border border-cyan-300/70" />
          <span className="absolute inset-0 rounded-full border border-white/25 bg-black/30" />
          <Pointer className="touch-hint__hand relative h-6 w-6 text-white/90" />
        </span>
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-white/75 [text-shadow:0_1px_8px_#000]">
          Tocá
        </span>
      </div>

      {/* --cookie-banner-height la define CookieBanner: así el aviso no tapa el botón. */}
      <div
        className="pointer-events-none absolute inset-x-0 flex flex-col items-center gap-4 px-6 text-center transition-[bottom] duration-300"
        style={{ bottom: 'calc(var(--cookie-banner-height, 0px) + 1.25rem)' }}
      >
        <p
          className={`max-w-xs text-sm leading-snug text-white/80 [text-shadow:0_1px_8px_#000] transition-opacity duration-700 sm:max-w-none ${
            touched || reduceMotion ? 'opacity-0' : 'opacity-100'
          }`}
        >
          Así se conectan las neuronas, y así aprende la IA. Mantené apretado y arrastrá, o tocá dos veces seguidas.
        </p>
        <button
          type="button"
          onClick={goNext}
          className="pointer-events-auto inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-cyan-400/60 bg-black/70 px-6 text-sm font-semibold text-white transition-colors hover:border-cyan-300 hover:bg-cyan-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
        >
          Conocé ALENIA
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
