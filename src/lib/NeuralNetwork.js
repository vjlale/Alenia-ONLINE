/**
 * Red neuronal dibujada en un canvas: neuronas que flotan, se conectan y se mandan señales.
 * No depende de React. La usa src/components/landing/NeuralExperience.jsx.
 */

const TAU = Math.PI * 2;
const CYAN = [0, 225, 255];
const VIOLET = [150, 60, 255];
const MAGENTA = [255, 20, 190];
// Celeste suave: las señales que van y vienen, y las neuronas que se encienden.
const SPARK = [140, 225, 255];

const HOVER_RADIUS = 130;
const HOLD_RADIUS = 300;
// Al mantener apretado, las neuronas giran a esta distancia del dedo y arman una bola de energía.
const HOLD_ORBIT = 70;
// Si se sigue apretando, la bola se va ordenando en una esfera que gira.
const SPHERE_SLOTS = 36;
const SPHERE_START = 35;
const SPHERE_FRAMES = 150;
const SPHERE_SPIN = 0.022;
const SPHERE_TILT = 0.45;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

/** Punto número `index` de una esfera de radio 1, repartidos parejo sobre la superficie. */
function spherePoint(index) {
  const y = 1 - ((index % SPHERE_SLOTS) + 0.5) * (2 / SPHERE_SLOTS);
  const ring = Math.sqrt(1 - y * y);
  const angle = index * GOLDEN_ANGLE;
  return [Math.cos(angle) * ring, y, Math.sin(angle) * ring];
}

/** Gira un punto de la esfera y lo deja inclinado, para que se lea el volumen. */
function spin([x, y, z], angle) {
  const turnedX = x * Math.cos(angle) + z * Math.sin(angle);
  const turnedZ = z * Math.cos(angle) - x * Math.sin(angle);
  return [
    turnedX,
    y * Math.cos(SPHERE_TILT) - turnedZ * Math.sin(SPHERE_TILT),
    y * Math.sin(SPHERE_TILT) + turnedZ * Math.cos(SPHERE_TILT),
  ];
}
const MAX_SIGNALS = 90;

const DOUBLE_PRESS_MS = 350;
const DOUBLE_PRESS_DISTANCE = 45;
const BLAST_RADIUS = 340;
const BLAST_SPEED = 17;
// Después de la explosión, cada neurona vuelve de a poco a su lugar.
const RETURN_PULL = 0.0004;

const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const rgba = (color, alpha) => `rgba(${color[0]},${color[1]},${color[2]},${alpha})`;

/** Degradado de la red: cian, violeta y magenta. */
const tintColor = (tint) => (tint < 0.5 ? mix(CYAN, VIOLET, tint * 2) : mix(VIOLET, MAGENTA, tint * 2 - 1));

/** El brillo se dibuja una sola vez y después se copia: mucho más liviano que un degradado por neurona. */
function glowSprite(color) {
  const size = 64;
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const ctx = sprite.getContext('2d');
  const glow = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  glow.addColorStop(0, rgba(color, 0.7));
  glow.addColorStop(0.25, rgba(color, 0.22));
  glow.addColorStop(1, rgba(color, 0));
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, size, size);
  return sprite;
}

export class NeuralNetwork {
  /** `density` sube o baja la cantidad de neuronas (1 es la de la primera pantalla). */
  constructor(canvas, { density = 1 } = {}) {
    this.canvas = canvas;
    this.density = density;
    this.ctx = canvas.getContext('2d');
    this.neurons = [];
    this.signals = [];
    this.waves = [];
    this.sparks = [];
    this.held = 0;
    this.sphere = 0;
    this.sphereCount = 0;
    this.trail = [];
    this.lastPress = null;
    this.pointer = { x: 0, y: 0, over: false, pressed: false, touch: false };
    this.time = 0;
    this.nextSignal = 0;
    this.sprites = {
      cyan: glowSprite(CYAN),
      violet: glowSprite(VIOLET),
      magenta: glowSprite(MAGENTA),
      spark: glowSprite(SPARK),
    };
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
    this.sphereRadius = width < 768 ? 84 : 104;

    this.neurons.forEach((n) => {
      n.x *= scaleX;
      n.y *= scaleY;
      n.home = null;
    });
    const count = Math.round(Math.min(130, Math.max(48, (width * height) / 8500)) * this.density);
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
      home: null,
    };
  }

  /* ------------------------------ Interacción ------------------------------ */

  movePointer(x, y, touch = false) {
    // Al arrastrar queda una estela que se apaga sola.
    if (this.pointer.pressed) {
      this.trail.push({ x, y, life: 1 });
      if (this.trail.length > 60) this.trail.shift();
    }
    Object.assign(this.pointer, { x, y, over: true, touch });
  }

  press() {
    const { x, y } = this.pointer;
    const now = performance.now();
    const last = this.lastPress;
    if (last && now - last.at < DOUBLE_PRESS_MS && Math.hypot(x - last.x, y - last.y) < DOUBLE_PRESS_DISTANCE) {
      this.lastPress = null;
      this.explode(x, y);
      return;
    }
    this.lastPress = { x, y, at: now };
    this.pointer.pressed = true;
    this.held = 0;
    this.sphereCount = 0;
    this.fire(x, y, 0.7);
  }

  release() {
    if (!this.pointer.pressed) return;
    this.pointer.pressed = false;
    this.fire(this.pointer.x, this.pointer.y, 1);
  }

  /** El dedo empezó a mover la página: se suelta sin disparar la onda. */
  cancel() {
    this.lastPress = null;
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

  /** Doble clic o doble toque: una explosión que aleja las neuronas cercanas. */
  explode(x, y) {
    for (const n of this.neurons) {
      const dx = n.x - x;
      const dy = n.y - y;
      const distance = Math.hypot(dx, dy);
      if (distance > BLAST_RADIUS) continue;
      const strength = 1 - distance / BLAST_RADIUS;
      const angle = distance > 1 ? Math.atan2(dy, dx) : Math.random() * TAU;
      n.home = n.home || { x: n.x, y: n.y };
      n.vx = Math.cos(angle) * BLAST_SPEED * strength;
      n.vy = Math.sin(angle) * BLAST_SPEED * strength;
      n.charge = 1;
    }
    for (let i = 0; i < 28; i++) {
      const angle = (i / 28) * TAU + Math.random() * 0.2;
      const speed = 7 + Math.random() * 9;
      this.sparks.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 1, tint: Math.random() });
    }
    this.sparks = this.sparks.slice(-84);
    this.fire(x, y, 1);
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
    // La esfera aparece de a poco: 0 al apretar, 1 cuando ya está armada.
    if (pointer.pressed && pointer.over) this.held += step;
    const forming = pointer.pressed ? Math.min(1, Math.max(0, (this.held - SPHERE_START) / SPHERE_FRAMES)) : 0;
    const sphere = forming * forming * (3 - 2 * forming);
    this.sphere = sphere;

    for (const wave of this.waves) wave.radius += 9 * step;
    this.waves = this.waves.filter((w) => w.radius < 520 * w.power);

    for (const point of this.trail) point.life -= 0.028 * step;
    this.trail = this.trail.filter((point) => point.life > 0);

    for (const spark of this.sparks) {
      spark.x += spark.vx * step;
      spark.y += spark.vy * step;
      spark.vx *= 0.95 ** step;
      spark.vy *= 0.95 ** step;
      spark.life -= 0.022 * step;
    }
    this.sparks = this.sparks.filter((spark) => spark.life > 0);

    for (const n of this.neurons) {
      let front = 0;
      if (n.home) {
        const dx = n.home.x - n.x;
        const dy = n.home.y - n.y;
        n.vx += dx * RETURN_PULL * step;
        n.vy += dy * RETURN_PULL * step;
        if (Math.hypot(dx, dy) < 25 && Math.hypot(n.vx, n.vy) < 1) n.home = null;
      }
      if (pointer.over) {
        const dx = pointer.x - n.x;
        const dy = pointer.y - n.y;
        const distance = Math.hypot(dx, dy) || 1;
        if (pointer.pressed && distance < HOLD_RADIUS) {
          // Al mantener apretado, las neuronas se acercan y giran alrededor del punto.
          const pull = 1 - distance / HOLD_RADIUS;
          const direction = distance > HOLD_ORBIT ? 1 : -1.4;
          const loose = (1 - sphere * 0.85) * pull * 0.5 * step;
          n.vx += ((dx / distance) * direction - (dy / distance) * 0.55) * loose;
          n.vy += ((dy / distance) * direction + (dx / distance) * 0.55) * loose;
          n.charge = Math.max(n.charge, pull * 0.8);
          // Cada neurona toma un lugar de la esfera y lo sigue mientras gira.
          if (sphere > 0 && distance < HOLD_RADIUS * 0.75) {
            if (n.slot === undefined) n.slot = this.sphereCount++;
            const [sx, sy, sz] = spin(spherePoint(n.slot), this.time * SPHERE_SPIN);
            n.vx += (pointer.x + sx * this.sphereRadius - n.x) * 0.035 * sphere * step;
            n.vy += (pointer.y + sy * this.sphereRadius - n.y) * 0.035 * sphere * step;
            front = sz * sphere;
          }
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
      // Qué tan adelante (1) o atrás (-1) está en la esfera: adelante se ve más grande.
      n.front = front;
      if (!pointer.pressed) n.slot = undefined;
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
    return mix(tintColor(neuron.tint), SPARK, neuron.charge * 0.85);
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
        const color = tintColor((a.tint + b.tint) / 2);
        this.line(a.x, a.y, b.x, b.y, color, alpha, 0.8 + charge * 1.2);
      }
    }

    // Cada señal deja una estela que se va apagando hacia atrás.
    ctx.lineCap = 'round';
    for (const { from, to, progress } of this.signals) {
      const x = from.x + (to.x - from.x) * progress;
      const y = from.y + (to.y - from.y) * progress;
      const tail = Math.max(0, progress - 0.55);
      const tailX = from.x + (to.x - from.x) * tail;
      const tailY = from.y + (to.y - from.y) * tail;
      const trail = ctx.createLinearGradient(tailX, tailY, x, y);
      trail.addColorStop(0, rgba(SPARK, 0));
      trail.addColorStop(1, rgba(SPARK, 0.75));
      ctx.strokeStyle = trail;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(x, y);
      ctx.stroke();
      this.glow(sprites.spark, x, y, 8, 0.7);
    }
    ctx.lineCap = 'butt';

    for (const wave of this.waves) {
      const fade = 1 - wave.radius / (520 * wave.power);
      ctx.strokeStyle = rgba(CYAN, 0.35 * fade);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(wave.x, wave.y, wave.radius, 0, TAU);
      ctx.stroke();
    }

    for (let i = 1; i < this.trail.length; i++) {
      const from = this.trail[i - 1];
      const to = this.trail[i];
      this.line(from.x, from.y, to.x, to.y, tintColor(i / this.trail.length), to.life * 0.4, 1 + to.life * 2);
    }

    for (const spark of this.sparks) {
      const color = spark.tint > 0.5 ? SPARK : tintColor(spark.tint * 2);
      this.line(spark.x - spark.vx * 2.5, spark.y - spark.vy * 2.5, spark.x, spark.y, color, spark.life, 2);
    }

    for (const n of neurons) {
      const breath = 0.85 + Math.sin(this.time * 0.03 + n.phase) * 0.15;
      const base = n.tint < 0.33 ? sprites.cyan : n.tint < 0.67 ? sprites.violet : sprites.magenta;
      const sprite = n.charge > 0.5 ? sprites.spark : base;
      this.glow(sprite, n.x, n.y, n.radius * (3.6 + n.charge * 2.4) * breath, 0.4 * n.depth + n.charge * 0.25);
    }

    // Los puntos van encima, con color pleno: sumar luces los volvería blancos.
    ctx.globalCompositeOperation = 'source-over';
    for (const n of neurons) {
      ctx.fillStyle = rgba(this.colorOf(n), (0.6 + n.depth * 0.4) * (1 + Math.min(0, n.front || 0) * 0.45));
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.radius * (1 + n.charge * 0.5) * (1 + (n.front || 0) * 0.45), 0, TAU);
      ctx.fill();
    }

    ctx.globalCompositeOperation = 'lighter';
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
      this.line(n.x, n.y, pointer.x, pointer.y, this.colorOf(n), (1 - distance / reach) * (pointer.pressed ? 0.6 : 0.35), 1.2);
    }
    if (pointer.pressed && this.sphere > 0) this.drawSphere();
    const pulse = 1 + Math.sin(this.time * 0.12) * 0.12;
    this.glow(sprites.violet, pointer.x, pointer.y, (pointer.pressed ? 80 : 28) * pulse, 0.5);
    this.glow(sprites.cyan, pointer.x, pointer.y, (pointer.pressed ? 46 : 15) * pulse, pointer.pressed ? 0.85 : 0.7);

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

  /** Meridianos y paralelos muy finos: dan el volumen de la esfera sin sumar brillo. */
  drawSphere() {
    const { ctx, pointer, sphereRadius: radius } = this;
    const angle = this.time * SPHERE_SPIN;
    const STEPS = 48;
    const ring = (pointAt, tint) => {
      for (let i = 0; i < STEPS; i++) {
        const [x1, y1, z1] = spin(pointAt((i / STEPS) * TAU), angle);
        const [x2, y2] = spin(pointAt(((i + 1) / STEPS) * TAU), angle);
        // La mitad de atrás se ve más apagada que la de adelante.
        const alpha = (0.07 + (z1 + 1) * 0.1) * this.sphere;
        this.line(pointer.x + x1 * radius, pointer.y + y1 * radius, pointer.x + x2 * radius, pointer.y + y2 * radius, tintColor(tint), alpha, 1);
      }
    };
    for (let m = 0; m < 3; m++) {
      const turn = (m * Math.PI) / 3;
      ring((t) => [Math.sin(t) * Math.cos(turn), Math.cos(t), Math.sin(t) * Math.sin(turn)], m / 2);
    }
    for (const height of [-0.55, 0, 0.55]) {
      const wide = Math.sqrt(1 - height * height);
      ring((t) => [Math.cos(t) * wide, height, Math.sin(t) * wide], 0.5 + height * 0.6);
    }
    ctx.lineWidth = 1;
  }
}
