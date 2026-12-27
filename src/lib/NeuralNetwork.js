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
// Al mantener apretado, las neuronas cercanas se unen de a una y arman una figura 3D que gira.
// Cuantas más se unen, más compleja y definida: de un poliedro simple a una esfera detallada.
const REACH_START = 180;
const REACH_MAX = 340;
const REACH_GROWTH = 1.8;
const JOIN_EVERY = 4;
const JOIN_FRAMES = 70;
const LEAVE_FRAMES = 75;
const FIGURE_SPIN = 0.018;
const FIGURE_TILT = 0.45;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

/** Lugar número `index` de `count` puntos repartidos parejo sobre una esfera de radio 1. */
function spherePoint(index, count) {
  const y = Math.max(-1, 1 - (index + 0.5) * (2 / count));
  const ring = Math.sqrt(1 - y * y);
  const angle = index * GOLDEN_ANGLE;
  return [Math.cos(angle) * ring, y, Math.sin(angle) * ring];
}

/** Gira un punto de la figura y lo deja inclinado, para que se lea el volumen. */
function spin([x, y, z], angle) {
  const turnedX = x * Math.cos(angle) + z * Math.sin(angle);
  const turnedZ = z * Math.cos(angle) - x * Math.sin(angle);
  return [
    turnedX,
    y * Math.cos(FIGURE_TILT) - turnedZ * Math.sin(FIGURE_TILT),
    y * Math.sin(FIGURE_TILT) + turnedZ * Math.cos(FIGURE_TILT),
  ];
}
const MAX_SIGNALS = 90;

const DOUBLE_PRESS_MS = 350;
const DOUBLE_PRESS_DISTANCE = 45;
const BLAST_RADIUS = 340;
const BLAST_SPEED = 17;
// Después de soltar o de la explosión, cada neurona vuelve de a poco a su lugar.
const RETURN_PULL = 0.0014;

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
    this.members = [];
    this.size = 0;
    this.nextJoin = 0;
    // Luz del centro: 0 en reposo, 1 con la red apretada.
    this.core = 0;
    this.coreTurn = 0;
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
    this.figureRadius = width < 768 ? 116 : 155;
    this.maxMembers = width < 768 ? 70 : 110;
    // En pantallas chicas la explosión es más corta, para no dejarlas vacías.
    this.blastScale = Math.min(width, height) < 500 ? 0.4 : 1;
    // El espacio sigue más allá de la pantalla: lo que sale por un lado vuelve a entrar por el otro.
    this.margin = this.linkDistance;
    this.spaceWidth = width + this.margin * 2;
    this.spaceHeight = height + this.margin * 2;

    this.neurons.forEach((n) => {
      n.x *= scaleX;
      n.y *= scaleY;
      if (n.home) n.home = { x: n.home.x * scaleX, y: n.home.y * scaleY };
    });
    // La cantidad se calcula para la pantalla y se completa el espacio de alrededor con la misma densidad.
    const onScreen = Math.min(130, Math.max(48, (width * height) / 8500)) * this.density;
    this.screenShare = (width * height) / (this.spaceWidth * this.spaceHeight);
    const count = Math.round(onScreen / this.screenShare);
    while (this.neurons.length < count) this.neurons.push(this.createNeuron());
    if (this.neurons.length > count) {
      this.letGo();
      this.neurons.length = count;
      this.signals = [];
    }
  }

  createNeuron() {
    const angle = Math.random() * TAU;
    const depth = 0.55 + Math.random() * 0.45;
    return {
      x: Math.random() * this.spaceWidth - this.margin,
      y: Math.random() * this.spaceHeight - this.margin,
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
      member: false,
      joined: 0,
      point: null,
      edge: 0,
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
    this.nextJoin = 0;
    this.reach = REACH_START;
    this.radius = 0;
    this.fire(x, y, 0.7);
  }

  /**
   * Las neuronas unidas se sueltan y la figura se abre hacia afuera. De los lugares que
   * habían dejado, cada una toma el que le queda más cerca: así no se enredan en el centro.
   */
  letGo() {
    const { members, pointer } = this;
    const fromCenter = (home) => Math.hypot(...this.shortest(pointer, home));
    const homes = members.map((n) => n.home).sort((a, b) => fromCenter(b) - fromCenter(a));
    const waiting = new Set(members);
    for (const home of homes) {
      let nearest = null;
      let best = Infinity;
      for (const n of waiting) {
        const distance = Math.hypot(...this.shortest(n, home));
        if (distance < best) [nearest, best] = [n, distance];
      }
      waiting.delete(nearest);
      nearest.home = home;
      nearest.member = false;
    }
    this.members = [];
    this.size = 0;
  }

  release() {
    if (!this.pointer.pressed) return;
    this.pointer.pressed = false;
    this.letGo();
    this.fire(this.pointer.x, this.pointer.y, 1);
  }

  /** El dedo empezó a mover la página: se suelta sin disparar la onda. */
  cancel() {
    this.lastPress = null;
    this.letGo();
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
    const reach = BLAST_RADIUS * this.blastScale;
    const speed = BLAST_SPEED * this.blastScale;
    for (const n of this.neurons) {
      const dx = n.x - x;
      const dy = n.y - y;
      const distance = Math.hypot(dx, dy);
      if (distance > reach) continue;
      const strength = 1 - distance / reach;
      const angle = distance > 1 ? Math.atan2(dy, dx) : Math.random() * TAU;
      n.home = n.home || { x: n.x, y: n.y };
      n.vx = Math.cos(angle) * speed * strength;
      n.vy = Math.sin(angle) * speed * strength;
      n.charge = 1;
    }
    for (let i = 0; i < 28; i++) {
      const angle = (i / 28) * TAU + Math.random() * 0.2;
      const pace = 7 + Math.random() * 9;
      this.sparks.push({ x, y, vx: Math.cos(angle) * pace, vy: Math.sin(angle) * pace, life: 1, tint: Math.random() });
    }
    this.sparks = this.sparks.slice(-84);
    this.fire(x, y, 1);
  }

  /* -------------------------------- Cálculo -------------------------------- */

  sendSignal(from, hops) {
    if (this.signals.length >= MAX_SIGNALS) return;
    // Dentro de la figura, las señales van por las aristas y no por el aire. Algunas se cortan, para no llenarla.
    const inFigure = from.member && from.joined > 0.5;
    if (inFigure && Math.random() < 0.15) return;
    const near = this.neurons.filter(
      (n) =>
        n !== from &&
        Math.hypot(n.x - from.x, n.y - from.y) < this.linkDistance * 0.9 &&
        (!inFigure || this.neighbors(from, n))
    );
    if (!near.length) return;
    const to = near[Math.floor(Math.random() * near.length)];
    this.signals.push({ from, to, progress: 0, hops });
  }

  /** Camino más corto entre dos puntos, también cruzando el borde de la pantalla. */
  shortest(from, to) {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    return [
      dx - Math.round(dx / this.spaceWidth) * this.spaceWidth,
      dy - Math.round(dy / this.spaceHeight) * this.spaceHeight,
    ];
  }

  wrap(n) {
    const { margin, spaceWidth, spaceHeight } = this;
    if (n.x < -margin) n.x += spaceWidth;
    else if (n.x > spaceWidth - margin) n.x -= spaceWidth;
    if (n.y < -margin) n.y += spaceHeight;
    else if (n.y > spaceHeight - margin) n.y -= spaceHeight;
  }

  /** Mientras se aprieta: suma las neuronas cercanas y las acomoda en la figura, que crece con cada una. */
  gather(step) {
    const { pointer, members } = this;
    this.held += step;
    this.reach = Math.min(REACH_MAX, REACH_START + this.held * REACH_GROWTH);
    const radius = this.figureRadius * (0.35 + 0.65 * Math.sqrt(this.size / this.maxMembers));
    this.radius = radius;

    if (this.held > this.nextJoin && members.length < this.maxMembers) {
      let nearest = null;
      let best = radius + 70;
      for (const n of this.neurons) {
        if (n.member) continue;
        const distance = Math.hypot(...this.shortest(n, pointer));
        if (distance < best) [nearest, best] = [n, distance];
      }
      if (nearest) {
        nearest.home = nearest.home || { x: nearest.x, y: nearest.y };
        // Si venía del otro lado, se la ubica en el lado del dedo: ese cruce pasa fuera de la pantalla.
        const [dx, dy] = this.shortest(nearest, pointer);
        nearest.x = pointer.x - dx;
        nearest.y = pointer.y - dy;
        nearest.member = true;
        nearest.charge = 1;
        members.push(nearest);
        this.nextJoin = this.held + JOIN_EVERY;
      }
    }

    // El tamaño sigue a la cantidad con suavidad, para que los lugares se corran sin saltos.
    this.size += (members.length - this.size) * Math.min(1, 0.06 * step);
    const count = Math.max(4, this.size);
    // Distancia entre lugares vecinos: con más neuronas, aristas más cortas y más detalle.
    this.edgeLength = 1.3 * Math.sqrt((2 * TAU) / count);
    members.forEach((n, i) => {
      n.joined = Math.min(1, n.joined + step / JOIN_FRAMES);
      n.edge = this.edgeLength;
      n.point = spin(spherePoint(Math.min(i, count - 0.5), count), this.time * FIGURE_SPIN);
      const [x, y, z] = n.point;
      const near = 1 + z * 0.16;
      const grip = (0.006 + 0.034 * n.joined) * step;
      n.vx += (pointer.x + x * radius * near - n.x) * grip;
      n.vy += (pointer.y + y * radius * near - n.y) * grip;
      n.charge = Math.max(n.charge, 0.2);
    });
  }

  update(step) {
    this.time += step;
    const { pointer } = this;
    const holding = pointer.pressed && pointer.over;
    if (holding) this.gather(step);
    this.core += ((holding ? 1 : 0) - this.core) * Math.min(1, 0.09 * step);
    this.coreTurn += (0.025 + 0.035 * this.core) * step;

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
      if (!n.member && n.joined > 0) {
        n.joined = Math.max(0, n.joined - step / LEAVE_FRAMES);
        if (n.joined === 0) n.point = null;
      }
      if (pointer.over && !n.member) {
        const [dx, dy] = this.shortest(n, pointer);
        const distance = Math.hypot(dx, dy) || 1;
        if (pointer.pressed && distance < this.reach) {
          n.home = n.home || { x: n.x, y: n.y };
          // Todavía no se unió: el dedo la va trayendo, más fuerte cuanto más cerca está.
          // No pasa del borde de la figura, y si ya está completa queda flotando alrededor.
          const inside = distance < this.radius + 25;
          const full = this.members.length >= this.maxMembers;
          const direction = inside ? -1 : full ? 0 : 1;
          const pull = direction * (0.25 + 0.75 * (1 - distance / this.reach)) * 0.28 * step;
          n.vx += (dx / distance) * pull;
          n.vy += (dy / distance) * pull;
          n.charge = Math.max(n.charge, (1 - distance / this.reach) * 0.5);
        } else if (!pointer.pressed && distance < HOVER_RADIUS) {
          const push = (1 - distance / HOVER_RADIUS) * 0.3 * step;
          n.vx -= (dx / distance) * push;
          n.vy -= (dy / distance) * push;
        }
      }
      if (n.home && !holding) {
        const [dx, dy] = this.shortest(n, n.home);
        n.vx += dx * RETURN_PULL * step;
        n.vy += dy * RETURN_PULL * step;
        // Ya llegó cerca de su lugar: sigue flotando libre.
        if (Math.hypot(dx, dy) < 16 && Math.hypot(n.vx, n.vy) < 1) n.home = null;
      }

      for (const wave of this.waves) {
        const dx = n.x - wave.x;
        const dy = n.y - wave.y;
        const distance = Math.hypot(dx, dy) || 1;
        if (Math.abs(distance - wave.radius) < 14) {
          const strength = wave.power * (1 - wave.radius / (520 * wave.power));
          n.home = n.home || { x: n.x, y: n.y };
          n.vx += (dx / distance) * strength * 0.9 * step;
          n.vy += (dy / distance) * strength * 0.9 * step;
          if (n.charge < 0.4 && Math.random() < 0.35) this.sendSignal(n, 2);
          n.charge = 1;
        }
      }

      // Dentro de la figura se frenan antes, para que quede firme y no tiemble al arrastrarla.
      const friction = (n.member ? 0.94 - 0.1 * n.joined : 0.94) ** step;
      n.vx *= friction;
      n.vy *= friction;
      n.x += (n.vx + n.driftX) * step;
      n.y += (n.vy + n.driftY) * step;
      if (!n.member) this.wrap(n);
      n.charge *= 0.965 ** step;
    }

    // Aunque nadie la toque, la red "piensa": cada tanto sale una señal nueva.
    if (this.time > this.nextSignal) {
      this.nextSignal = this.time + (8 + Math.random() * 14) * this.screenShare;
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

  /** Qué tan adelante (1) o atrás (-1) está en la figura; 0 si anda suelta. */
  depthOf(neuron) {
    return neuron.point ? neuron.point[2] * neuron.joined : 0;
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
        if (this.bothOutside(a, b)) continue;
        // Entre dos neuronas de la figura, las conexiones comunes dejan lugar a las aristas.
        const bond = Math.min(a.joined, b.joined);
        if (bond > 0) this.drawEdge(a, b, bond);
        if (bond === 1) continue;
        const loose = (1 - Math.max(a.joined, b.joined)) ** 2;
        const share = bond > 0 ? loose : 0.25 + 0.75 * loose;
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        if (Math.abs(dx) > linkDistance || Math.abs(dy) > linkDistance) continue;
        const distance = Math.hypot(dx, dy);
        if (distance > linkDistance) continue;
        const charge = Math.max(a.charge, b.charge);
        const alpha = (1 - distance / linkDistance) * (0.5 * a.depth * b.depth + charge * 0.4) * share;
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

    const visible = neurons.filter((n) => n.x > -40 && n.x < this.width + 40 && n.y > -40 && n.y < this.height + 40);
    for (const n of visible) {
      const breath = 0.85 + Math.sin(this.time * 0.03 + n.phase) * 0.15;
      const base = n.tint < 0.33 ? sprites.cyan : n.tint < 0.67 ? sprites.violet : sprites.magenta;
      const sprite = n.charge > 0.5 ? sprites.spark : base;
      this.glow(sprite, n.x, n.y, n.radius * (3.6 + n.charge * 2.4) * breath, 0.4 * n.depth + n.charge * 0.25);
    }

    // Los puntos van encima, con color pleno: sumar luces los volvería blancos.
    ctx.globalCompositeOperation = 'source-over';
    for (const n of visible) {
      // Las de adelante se ven más grandes; las de atrás, más chicas y apagadas.
      const front = this.depthOf(n);
      ctx.fillStyle = rgba(this.colorOf(n), (0.6 + n.depth * 0.4) * (1 + Math.min(0, front) * 0.45));
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.radius * (1 + n.charge * 0.5) * (1 + front * 0.45), 0, TAU);
      ctx.fill();
    }

    ctx.globalCompositeOperation = 'lighter';
    if (pointer.over || this.core > 0.02) this.drawPointer();
    ctx.globalCompositeOperation = 'source-over';
  }

  /** El cursor (o el dedo) es una neurona más: se conecta con las que tiene cerca. */
  drawPointer() {
    const { ctx, pointer, neurons, sprites, core } = this;
    // Con el mouse siempre queda una luz chica; con el dedo, solo mientras aprieta.
    const mouse = pointer.over && !pointer.touch;
    const seen = mouse ? 1 : core;
    // Las líneas hacia las neuronas cercanas se apagan a medida que se arma la figura: las reemplazan sus aristas.
    let strength = mouse ? 0.35 * (1 - core) : 0;
    if (pointer.pressed) strength = (0.5 * seen) / (1 + this.size / 8);
    const reach = pointer.pressed ? this.reach : HOVER_RADIUS * 1.5;
    for (const n of neurons) {
      const distance = Math.hypot(n.x - pointer.x, n.y - pointer.y);
      if (distance > reach) continue;
      this.line(n.x, n.y, pointer.x, pointer.y, this.colorOf(n), (1 - distance / reach) * strength, 1.2);
    }
    const pulse = 1 + Math.sin(this.time * 0.12) * 0.12;
    this.glow(sprites.violet, pointer.x, pointer.y, (28 + 52 * core) * pulse, 0.5 * seen);
    this.glow(sprites.cyan, pointer.x, pointer.y, (15 + 31 * core) * pulse, (0.7 + 0.15 * core) * seen);

    const ring = (17 + 17 * core) * pulse;
    ctx.strokeStyle = rgba(CYAN, 0.85 * seen);
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 3; i++) {
      const start = this.coreTurn + (i * TAU) / 3;
      ctx.beginPath();
      ctx.arc(pointer.x, pointer.y, ring, start, start + TAU / 5);
      ctx.stroke();
    }
  }

  /** Las dos quedaron fuera de la pantalla por el mismo lado: su conexión no se ve. */
  bothOutside(a, b) {
    const { width, height } = this;
    return (a.x < 0 && b.x < 0) || (a.x > width && b.x > width) || (a.y < 0 && b.y < 0) || (a.y > height && b.y > height);
  }

  /** Son vecinas en la figura. Las que se están soltando no se mezclan con las de una figura nueva. */
  neighbors(a, b) {
    if (a.member !== b.member || !a.point || !b.point) return false;
    const [ax, ay, az] = a.point;
    const [bx, by, bz] = b.point;
    return Math.hypot(ax - bx, ay - by, az - bz) <= Math.min(a.edge, b.edge);
  }

  /** Arista de la figura: une solo lugares vecinos, y la parte de atrás se ve más apagada. */
  drawEdge(a, b, bond) {
    if (!this.neighbors(a, b)) return;
    // Al soltarse, una pudo salir por el otro lado de la pantalla.
    if (Math.abs(a.x - b.x) > this.width / 2 || Math.abs(a.y - b.y) > this.height / 2) return;
    const front = ((a.point[2] + b.point[2]) / 2 + 1) / 2;
    const alpha = (0.1 + front * 0.6) * bond;
    this.line(a.x, a.y, b.x, b.y, tintColor((a.tint + b.tint) / 2), alpha, 0.7 + front * 0.9);
  }
}
