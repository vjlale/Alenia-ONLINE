import { useEffect } from 'react';

const CONTROLS = 'button, a';
// Cuánto hay que apoyar el dedo para tomar la red. Un deslizamiento rápido mueve la página.
const HOLD_MS = 160;
const MOVE_TOLERANCE = 8;

/**
 * Conecta el mouse y el dedo con la red neuronal.
 * - Mouse: moverlo empuja las neuronas; mantener apretado las une de a poco en una figura 3D, y arrastrar suma más.
 * - Doble clic o doble toque: explosión que aleja las neuronas cercanas (la detecta la red).
 * - Dedo: tocar enciende la red; apoyar y arrastrar (o deslizar de costado) la lleva.
 *   Deslizar rápido hacia arriba o abajo mueve la página, para no dejar a nadie atrapado.
 */
export function useNeuralPointer(areaRef, networkRef, onInteract) {
  useEffect(() => {
    const area = areaRef.current;
    if (!area) return undefined;

    let touch = null;
    let mouseDown = false;

    const onControl = (e) => e.target instanceof Element && e.target.closest(CONTROLS) !== null;
    const moveTo = ({ clientX, clientY }, isTouch) => {
      const rect = area.getBoundingClientRect();
      networkRef.current?.movePointer(clientX - rect.left, clientY - rect.top, isTouch);
    };

    const isMouse = (e) => e.pointerType !== 'touch';
    const handlePointerMove = (e) => isMouse(e) && moveTo(e, false);
    const handlePointerDown = (e) => {
      if (!isMouse(e) || e.button !== 0 || onControl(e)) return;
      mouseDown = true;
      moveTo(e, false);
      networkRef.current?.press();
      onInteract();
    };
    const handlePointerUp = (e) => {
      if (!isMouse(e) || !mouseDown) return;
      mouseDown = false;
      networkRef.current?.release();
    };
    const handlePointerLeave = (e) => {
      if (!isMouse(e)) return;
      mouseDown = false;
      networkRef.current?.leave();
    };

    const dropTouch = () => {
      if (touch) networkRef.current?.cancel();
      touch = null;
    };
    const handleTouchStart = (e) => {
      if (onControl(e)) return;
      if (e.touches.length > 1) {
        dropTouch();
        return;
      }
      const [finger] = e.touches;
      const started = { x: finger.clientX, y: finger.clientY, since: e.timeStamp, captured: false };
      touch = started;
      // Con el dedo quieto ya se arma la figura: la señal de «tocá» no tiene que quedar encima.
      setTimeout(() => touch === started && onInteract(), HOLD_MS);
      moveTo(finger, true);
      networkRef.current?.press();
    };
    const handleTouchMove = (e) => {
      if (!touch) return;
      const [finger] = e.touches;
      const dx = Math.abs(finger.clientX - touch.x);
      const dy = Math.abs(finger.clientY - touch.y);
      if (!touch.captured) {
        const held = e.timeStamp - touch.since > HOLD_MS;
        if (held || (dx > dy && dx > MOVE_TOLERANCE)) {
          touch.captured = true;
          onInteract();
        } else if (dy > MOVE_TOLERANCE) {
          dropTouch();
          return;
        } else {
          return;
        }
      }
      // Si el navegador ya empezó a mover la página, no se lo puede frenar: se suelta la red.
      if (!e.cancelable) {
        dropTouch();
        return;
      }
      e.preventDefault();
      moveTo(finger, true);
    };
    const handleTouchEnd = () => {
      if (!touch) return;
      touch = null;
      networkRef.current?.leave();
      onInteract();
    };
    const preventMenu = (e) => !onControl(e) && e.preventDefault();

    area.addEventListener('pointermove', handlePointerMove);
    area.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);
    area.addEventListener('pointerleave', handlePointerLeave);
    area.addEventListener('touchstart', handleTouchStart, { passive: true });
    area.addEventListener('touchmove', handleTouchMove, { passive: false });
    area.addEventListener('touchend', handleTouchEnd);
    area.addEventListener('touchcancel', dropTouch);
    area.addEventListener('contextmenu', preventMenu);
    return () => {
      area.removeEventListener('pointermove', handlePointerMove);
      area.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      area.removeEventListener('pointerleave', handlePointerLeave);
      area.removeEventListener('touchstart', handleTouchStart);
      area.removeEventListener('touchmove', handleTouchMove);
      area.removeEventListener('touchend', handleTouchEnd);
      area.removeEventListener('touchcancel', dropTouch);
      area.removeEventListener('contextmenu', preventMenu);
    };
  }, [areaRef, networkRef, onInteract]);
}
