/**
 * Red neuronal dibujada en un canvas: neuronas que flotan, se conectan y se mandan señales.
 * No depende de React. La usa src/components/landing/NeuralExperience.jsx.
 */

const TAU = Math.PI * 2;
const CYAN = [34, 230, 230];
const VIOLET = [168, 85, 247];
const WHITE = [235, 255, 255];

const HOVER_RADIUS = 130;
const HOLD_RADIUS = 300;
const HOLD_ORBIT = 70;
const MAX_SIGNALS = 90;

const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const rgba = (color, alpha) => `rgba(${color[0]},${color[1]},${color[2]},${alpha})`;

/** El brillo se dibuja una sola vez y después se copia: mucho más liviano que un degradado por neurona. */
function glowSprite(color) {
  const size = 64;
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const ctx = sprite.getContext('2d');
  const glow = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  glow.addColorStop(0, rgba(color, 0.95));
  glow.addColorStop(0.25, rgba(color, 0.45));
  glow.addColorStop(1, rgba(color, 0));
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, size, size);
  return sprite;
}

export class NeuralNetwork {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.neurons = [];
    this.signals = [];
    this.waves = [];
    this.pointer = { x: 0, y: 0, over: false, pressed: false, touch: false };
    this.time = 0;
    this.nextSignal = 0;
    this.sprites = { cyan: glowSprite(CYAN), violet: glowSprite(VIOLET), white: glowSprite(WHITE) };
    this.resize();
  }

  resize() {
    const { clientWidth: width, clientHeight: height } = this.canvas;
    if (!width || !height) return;
    const scaleX = this.width ? width / this.width : 1;
    const scaleY = this.height ? height / this.height : 1;
    this.width = width;
    this.height = height;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(width * this.dpr);
    this.canvas.height = Math.round(height * this.dpr);
    this.linkDistance = width < 768 ? 130 : 190;

    this.neurons.forEach((n) => {
      n.x *= scaleX;
      n.y *= scaleY;
    });
    const count = Math.round(Math.min(130, Math.max(48, (width * height) / 8500)));
    while (this.neurons.length < count) this.neurons.push(this.createNeuron());
    if (this.neurons.length > count) {
      this.neurons.length = count;
      this.signals = [];
    }
  }

  createNeuron() {
    const angle = Math.random() * TAU;
    const depth = 0.55 + Math.random() * 0.45;
    return {
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      vx: 0,
      vy: 0,
      driftX: Math.cos(angle) * 0.22 * depth,
      driftY: Math.sin(angle) * 0.22 * depth,
      depth,
      radius: (1.8 + Math.random() * 2) * depth,
      tint: Math.random(),
      phase: Math.random() * TAU,
      charge: 0,
    };
  }

  /* ------------------------------ Interacción ------------------------------ */

  movePointer(x, y, touch = false) {
    Object.assign(this.pointer, { x, y, over: true, touch });
  }

  press() {
    this.pointer.pressed = true;
    this.fire(this.pointer.x, this.pointer.y, 0.7);
  }

  release() {
    if (!this.pointer.pressed) return;
    this.pointer.pressed = false;
    this.fire(this.pointer.x, this.pointer.y, 1);
  }

  /** El dedo empezó a mover la página: se suelta sin disparar la onda. */
  cancel() {
    this.pointer.pressed = false;
    this.pointer.over = false;
  }

  leave() {
    this.release();
    this.pointer.over = false;
  }

  /** Una onda que sale del punto tocado, empuja y enciende las neuronas que cruza. */
  fire(x, y, power) {
    this.waves.push({ x, y, radius: 0, power });
    if (this.waves.length > 4) this.waves.shift();
  }

  /* -------------------------------- Cálculo -------------------------------- */

  sendSignal(from, hops) {
    if (this.signals.length >= MAX_SIGNALS) return;
    const near = this.neurons.filter(
      (n) => n !== from && Math.hypot(n.x - from.x, n.y - from.y) < this.linkDistance * 0.9
    );
    if (!near.length) return;
    const to = near[Math.floor(Math.random() * near.length)];
    this.signals.push({ from, to, progress: 0, hops });
  }

  update(step) {
    this.time += step;
    const { pointer, width, height } = this;

    for (const wave of this.waves) wave.radius += 9 * step;
    this.waves = this.waves.filter((w) => w.radius < 520 * w.power);

    for (const n of this.neurons) {
      if (pointer.over) {
        const dx = pointer.x - n.x;
        const dy = pointer.y - n.y;
        const distance = Math.hypot(dx, dy) || 1;
        if (pointer.pressed && distance < HOLD_RADIUS) {
          // Al mantener apretado, las neuronas se acercan y giran alrededor del punto.
          const pull = 1 - distance / HOLD_RADIUS;
          const direction = distance > HOLD_ORBIT ? 1 : -1.4;
          n.vx += ((dx / distance) * direction - (dy / distance) * 0.55) * pull * 0.5 * step;
          n.vy += ((dy / distance) * direction + (dx / distance) * 0.55) * pull * 0.5 * step;
          n.charge = Math.max(n.charge, pull * 0.8);
        } else if (!pointer.pressed && distance < HOVER_RADIUS) {
          const push = (1 - distance / HOVER_RADIUS) * 0.3 * step;
          n.vx -= (dx / distance) * push;
          n.vy -= (dy / distance) * push;
        }
      }

      for (const wave of this.waves) {
        const dx = n.x - wave.x;
        const dy = n.y - wave.y;
        const distance = Math.hypot(dx, dy) || 1;
        if (Math.abs(distance - wave.radius) < 14) {
          const strength = wave.power * (1 - wave.radius / (520 * wave.power));
          n.vx += (dx / distance) * strength * 0.9 * step;
          n.vy += (dy / distance) * strength * 0.9 * step;
          if (n.charge < 0.4 && Math.random() < 0.35) this.sendSignal(n, 2);
          n.charge = 1;
        }
      }

      const friction = 0.94 ** step;
      n.vx *= friction;
      n.vy *= friction;
      n.x += (n.vx + n.driftX) * step;
      n.y += (n.vy + n.driftY) * step;
      if (n.x < 0 || n.x > width) {
        n.x = Math.max(0, Math.min(width, n.x));
        n.driftX = Math.abs(n.driftX) * (n.x === 0 ? 1 : -1);
        n.vx *= -0.5;
      }
      if (n.y < 0 || n.y > height) {
        n.y = Math.max(0, Math.min(height, n.y));
        n.driftY = Math.abs(n.driftY) * (n.y === 0 ? 1 : -1);
        n.vy *= -0.5;
      }
      n.charge *= 0.965 ** step;
    }

    // Aunque nadie la toque, la red "piensa": cada tanto sale una señal nueva.
    if (this.time > this.nextSignal) {
      this.nextSignal = this.time + 8 + Math.random() * 14;
      this.sendSignal(this.neurons[Math.floor(Math.random() * this.neurons.length)], 5);
    }
    const arrived = [];
    this.signals = this.signals.filter((signal) => {
      signal.progress += 0.035 * step;
      if (Math.hypot(signal.from.x - signal.to.x, signal.from.y - signal.to.y) > this.linkDistance) return false;
      if (signal.progress < 1) return true;
      arrived.push(signal);
      return false;
    });
    for (const { to, hops } of arrived) {
      to.charge = 1;
      if (hops > 0) this.sendSignal(to, hops - 1);
    }
  }

  /* --------------------------------- Dibujo -------------------------------- */

  colorOf(neuron) {
    return mix(mix(CYAN, VIOLET, neuron.tint), WHITE, neuron.charge * 0.6);
  }

  line(x1, y1, x2, y2, color, alpha, width) {
    const { ctx } = this;
    ctx.strokeStyle = rgba(color, alpha);
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  glow(sprite, x, y, radius, alpha) {
    this.ctx.globalAlpha = Math.min(1, alpha);
    this.ctx.drawImage(sprite, x - radius, y - radius, radius * 2, radius * 2);
    this.ctx.globalAlpha = 1;
  }

  draw() {
    const { ctx, neurons, pointer, sprites, linkDistance } = this;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, this.width, this.height);
    ctx.globalCompositeOperation = 'lighter';

    for (let i = 0; i < neurons.length; i++) {
      const a = neurons[i];
      for (let j = i + 1; j < neurons.length; j++) {
        const b = neurons[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        if (Math.abs(dx) > linkDistance || Math.abs(dy) > linkDistance) continue;
        const distance = Math.hypot(dx, dy);
        if (distance > linkDistance) continue;
        const charge = Math.max(a.charge, b.charge);
        const alpha = (1 - distance / linkDistance) * (0.5 * a.depth * b.depth + charge * 0.4);
        if (alpha < 0.02) continue;
        const color = mix(CYAN, VIOLET, (a.tint + b.tint) / 2);
        this.line(a.x, a.y, b.x, b.y, color, alpha, 0.8 + charge * 1.2);
      }
    }

    for (const { from, to, progress } of this.signals) {
      const x = from.x + (to.x - from.x) * progress;
      const y = from.y + (to.y - from.y) * progress;
      const tail = Math.max(0, progress - 0.3);
      this.line(from.x + (to.x - from.x) * tail, from.y + (to.y - from.y) * tail, x, y, WHITE, 0.7, 1.6);
      this.glow(sprites.white, x, y, 9, 0.9);
    }

    for (const wave of this.waves) {
      const fade = 1 - wave.radius / (520 * wave.power);
      ctx.strokeStyle = rgba(CYAN, 0.35 * fade);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(wave.x, wave.y, wave.radius, 0, TAU);
      ctx.stroke();
    }

    for (const n of neurons) {
      const breath = 0.85 + Math.sin(this.time * 0.03 + n.phase) * 0.15;
      const sprite = n.tint > 0.5 ? sprites.violet : sprites.cyan;
      this.glow(sprite, n.x, n.y, n.radius * (4.5 + n.charge * 5) * breath, 0.45 * n.depth + n.charge * 0.5);
      ctx.fillStyle = rgba(this.colorOf(n), 0.55 + n.depth * 0.45);
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.radius * (1 + n.charge * 0.5), 0, TAU);
      ctx.fill();
    }

    if (pointer.over) this.drawPointer();
    ctx.globalCompositeOperation = 'source-over';
  }

  /** El cursor (o el dedo) es una neurona más: se conecta con las que tiene cerca. */
  drawPointer() {
    const { ctx, pointer, neurons, sprites } = this;
    const reach = pointer.pressed ? HOLD_RADIUS * 0.8 : HOVER_RADIUS * 1.5;
    for (const n of neurons) {
      const distance = Math.hypot(n.x - pointer.x, n.y - pointer.y);
      if (distance > reach) continue;
      this.line(n.x, n.y, pointer.x, pointer.y, this.colorOf(n), (1 - distance / reach) * (pointer.pressed ? 0.7 : 0.35), 1.2);
    }
    const pulse = 1 + Math.sin(this.time * 0.12) * 0.12;
    this.glow(sprites.violet, pointer.x, pointer.y, (pointer.pressed ? 85 : 32) * pulse, 0.6);
    this.glow(sprites.cyan, pointer.x, pointer.y, (pointer.pressed ? 48 : 18) * pulse, 0.95);

    const ring = pointer.pressed ? 34 : 17;
    ctx.strokeStyle = rgba(CYAN, 0.85);
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 3; i++) {
      const start = this.time * (pointer.pressed ? 0.06 : 0.025) + (i * TAU) / 3;
      ctx.beginPath();
      ctx.arc(pointer.x, pointer.y, ring * pulse, start, start + TAU / 5);
      ctx.stroke();
    }
  }
}
