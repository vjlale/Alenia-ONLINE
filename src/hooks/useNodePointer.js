import { useEffect, useRef } from 'react';

const INTERACTIVE_SELECTOR = 'button, a, input, textarea, select, label, [role="dialog"]';

/**
 * Posición del mouse sobre la red de nodos del Inicio.
 * - Mover el mouse aparta los nodos; mantener apretado los atrae.
 * - Es un fondo: en celulares no escucha el toque, así el dedo siempre mueve la página.
 * Devuelve una ref (sin estado) para no volver a dibujar React en cada movimiento.
 */
export function useNodePointer(containerRef) {
  const pointerRef = useRef({ position: null, pressed: false });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const update = (e, pressed) => {
      if (e.pointerType !== 'mouse') return;
      const rect = el.getBoundingClientRect();
      pointerRef.current = {
        position: { x: e.clientX - rect.left, y: e.clientY - rect.top },
        pressed,
      };
    };

    const handleDown = (e) => {
      const onControl = e.target instanceof Element && e.target.closest(INTERACTIVE_SELECTOR);
      update(e, !onControl);
    };
    const handleMove = (e) => update(e, pointerRef.current.pressed);
    const handleUp = (e) => update(e, false);
    const handleLeave = () => {
      pointerRef.current = { position: null, pressed: false };
    };

    el.addEventListener('pointerdown', handleDown);
    el.addEventListener('pointermove', handleMove);
    el.addEventListener('pointerup', handleUp);
    el.addEventListener('pointerleave', handleLeave);
    return () => {
      el.removeEventListener('pointerdown', handleDown);
      el.removeEventListener('pointermove', handleMove);
      el.removeEventListener('pointerup', handleUp);
      el.removeEventListener('pointerleave', handleLeave);
    };
  }, [containerRef]);

  return pointerRef;
}
