import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { NeuralNetwork } from '../../lib/NeuralNetwork';

const FRAME_MS = 1000 / 60;
const DESKTOP = '(min-width: 768px)';

/**
 * Fondo de la sección oscura del Inicio: la misma red neuronal de la primera pantalla,
 * sin interacción y más tenue, para que el texto se lea bien. Ocupa una pantalla y
 * acompaña mientras se baja por la sección. Solo en pantallas grandes.
 */
export default function NodeNetworkBackground({ density = 1.25, className = '' }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(DESKTOP);
    const check = () => setDesktop(query.matches);
    check();
    query.addEventListener('change', check);
    return () => query.removeEventListener('change', check);
  }, []);

  const shouldRender = desktop && !reduceMotion;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!shouldRender || !canvas?.getContext('2d')) return undefined;
    const network = new NeuralNetwork(canvas, { density });

    let frame = null;
    let last = 0;
    const animate = (now) => {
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

    // Fuera de la pantalla no se anima, para no gastar batería.
    const visibility = new IntersectionObserver(([entry]) => {
      stop();
      if (entry.isIntersecting) frame = requestAnimationFrame(animate);
    });
    visibility.observe(containerRef.current);

    return () => {
      stop();
      onResize.disconnect();
      visibility.disconnect();
    };
  }, [shouldRender, density]);

  if (!shouldRender) return null;

  return (
    <div ref={containerRef} className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      <div className="sticky top-16 h-[calc(100vh-4rem)] w-full">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-60" />
      </div>
    </div>
  );
}
