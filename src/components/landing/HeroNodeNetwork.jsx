import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useNodePointer } from '../../hooks/useNodePointer';
import { Node } from '../../lib/Node';
import { AnimationController } from '../../lib/AnimationController';

const NODE_COLOR = 'hsl(180, 90%, 50%)';

const CONFIG = {
  nodeCount: 120,
  nodeCountReduced: 48,
  maxConnectionDistance: 200,
  centralNodeRadius: 16,
  attractRadius: 220,
  attractStrength: 0.28,
  repelRadius: 120,
  highlightRadius: 200,
};

function strokeConnection(ctx, a, b, opacity, lineWidth) {
  const gradient = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
  gradient.addColorStop(0, `hsla(280, 90%, 60%, ${opacity})`);
  gradient.addColorStop(0.5, `hsla(260, 85%, 55%, ${opacity})`);
  gradient.addColorStop(1, `hsla(180, 90%, 50%, ${opacity})`);
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.lineTo(b.x, b.y);
  ctx.strokeStyle = gradient;
  ctx.lineWidth = lineWidth;
  ctx.stroke();
}

function drawCentralNode(ctx, { x, y }) {
  const r = CONFIG.centralNodeRadius;
  const glow = ctx.createRadialGradient(x, y, 0, x, y, r * 3);
  glow.addColorStop(0, 'hsla(180, 90%, 50%, 0.9)');
  glow.addColorStop(0.4, 'hsla(260, 85%, 55%, 0.4)');
  glow.addColorStop(1, 'hsla(280, 90%, 60%, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y, r * 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = NODE_COLOR;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function drawFrame(ctx, nodes, pointer, { width, height }) {
  ctx.clearRect(0, 0, width, height);
  const { position, pressed } = pointer;
  const center = pressed ? position : null;
  const repel = pressed ? null : position;

  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i];
    node.update();

    if (center) {
      node.applyAttractForce(center.x, center.y, CONFIG.attractRadius, CONFIG.attractStrength);
      const opacity = (1 - node.distanceTo(center) / CONFIG.maxConnectionDistance) * 0.6;
      if (opacity > 0.05) strokeConnection(ctx, node, center, opacity, 2);
    } else if (repel) {
      node.applyMouseForce(repel.x, repel.y, CONFIG.repelRadius, 1);
    }

    for (let j = i + 1; j < nodes.length; j++) {
      const other = nodes[j];
      const distance = node.distanceTo(other);
      if (distance >= CONFIG.maxConnectionDistance) continue;

      let opacity = (1 - distance / CONFIG.maxConnectionDistance) * 0.5;
      let lineWidth = 1.5;
      if (repel) {
        const toMouse = Math.hypot((node.x + other.x) / 2 - repel.x, (node.y + other.y) / 2 - repel.y);
        if (toMouse < CONFIG.repelRadius) {
          const fade = toMouse / CONFIG.repelRadius;
          opacity *= fade * 0.3;
          lineWidth *= fade;
        } else if (toMouse < CONFIG.highlightRadius) {
          opacity *= 1.2;
          lineWidth = 2;
        }
      }
      if (opacity > 0.05) strokeConnection(ctx, node, other, opacity, lineWidth);
    }

    node.draw(ctx);
  }

  if (center) drawCentralNode(ctx, center);
}

/**
 * Red de nodos animada, como fondo decorativo de la primera pantalla del Inicio.
 * `containerRef` es la sección que la contiene: de ahí toma el movimiento del mouse.
 */
export default function HeroNodeNetwork({ containerRef }) {
  const canvasRef = useRef(null);
  const pointerRef = useNodePointer(containerRef);
  const reduceMotion = useReducedMotion() ?? AnimationController.shouldReduceMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return undefined;

    const dpr = AnimationController.getDevicePixelRatio();
    const size = { width: 0, height: 0 };
    let nodes = [];
    let frame = null;

    const resize = () => {
      size.width = canvas.clientWidth;
      size.height = canvas.clientHeight;
      canvas.width = size.width * dpr;
      canvas.height = size.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes.forEach((node) => node.updateBoundaries(size.width, size.height));
    };
    resize();

    const count = AnimationController.getOptimalNodeCount(
      reduceMotion ? CONFIG.nodeCountReduced : CONFIG.nodeCount
    );
    nodes = Array.from({ length: count }, () => new Node(size.width, size.height, NODE_COLOR));

    const settle = () => {
      nodes.forEach((node) => {
        node.opacity = node.targetOpacity;
        node.scale = node.targetScale;
      });
      drawFrame(ctx, nodes, { position: null, pressed: false }, size);
    };

    const animate = () => {
      drawFrame(ctx, nodes, pointerRef.current, size);
      frame = requestAnimationFrame(animate);
    };
    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = null;
    };

    // Con "menos movimiento" activado en el equipo, la red se dibuja una vez y queda quieta.
    let visibility;
    if (reduceMotion) {
      settle();
    } else {
      // Fuera de la pantalla no se anima, para no gastar batería.
      visibility = new IntersectionObserver(([entry]) => {
        stop();
        if (entry.isIntersecting) animate();
      });
      visibility.observe(canvas);
    }

    const onResize = new ResizeObserver(() => {
      resize();
      if (reduceMotion) settle();
    });
    onResize.observe(canvas);

    return () => {
      stop();
      visibility?.disconnect();
      onResize.disconnect();
    };
  }, [reduceMotion, pointerRef]);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" aria-hidden="true" />;
}
