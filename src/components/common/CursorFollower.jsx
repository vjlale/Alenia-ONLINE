import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CLICKABLE = 'a, button, [role="button"], label, select, summary';
// La red neuronal del Inicio dibuja su propio puntero.
const OWN_POINTER = '[data-own-pointer]';
const RING_SPRING = { stiffness: 1400, damping: 60, mass: 0.4 };

/**
 * Adorno que acompaña al puntero del mouse: un punto que va pegado al puntero
 * y un anillo que lo sigue de cerca. Solo en equipos con mouse.
 */
const CursorFollower = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [overLink, setOverLink] = useState(false);
  const [pressed, setPressed] = useState(false);

  // El punto no usa resorte: se mueve en el mismo instante que el mouse, sin volver a dibujar la página.
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, RING_SPRING);
  const ringY = useSpring(y, RING_SPRING);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const check = () => setEnabled(fine.matches && !calm.matches);
    check();
    fine.addEventListener('change', check);
    calm.addEventListener('change', check);
    return () => {
      fine.removeEventListener('change', check);
      calm.removeEventListener('change', check);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;
    let first = true;
    const handleMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      x.set(e.clientX);
      y.set(e.clientY);
      if (first) {
        // La primera vez el anillo aparece donde está el mouse, sin cruzar la pantalla.
        ringX.jump(e.clientX);
        ringY.jump(e.clientY);
        first = false;
      }
      const target = e.target instanceof Element ? e.target : null;
      setVisible(!target?.closest(OWN_POINTER));
      setOverLink(Boolean(target?.closest(CLICKABLE)));
    };
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown);
    window.addEventListener('pointerup', handleUp);
    document.documentElement.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      document.documentElement.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, x, y, ringX, ringY]);

  if (!enabled) return null;

  const ringScale = pressed ? 0.75 : overLink ? 1.45 : 1;

  return (
    <div aria-hidden="true" className={`transition-opacity duration-200 ${visible ? 'opacity-100' : 'opacity-0'}`}>
      {/* Anillo: sigue al puntero de cerca y se agranda sobre lo que se puede tocar */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[10000] -ml-4 -mt-4 h-8 w-8"
        style={{ x: ringX, y: ringY }}
      >
        <motion.div
          className="h-full w-full rounded-full border-[1.5px] border-cyan-300/70 shadow-[0_0_10px_rgba(0,225,255,0.35)]"
          animate={{
            scale: ringScale,
            borderColor: overLink ? 'rgba(255, 20, 190, 0.85)' : 'rgba(103, 232, 249, 0.7)',
            backgroundColor: overLink ? 'rgba(255, 20, 190, 0.08)' : 'rgba(0, 0, 0, 0)',
          }}
          transition={{ duration: 0.15 }}
        />
      </motion.div>

      {/* Punto: va pegado al puntero */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[10000] -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(0,225,255,0.9)]"
        style={{ x, y }}
      />
    </div>
  );
};

export default CursorFollower;
