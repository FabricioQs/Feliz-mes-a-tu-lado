export interface ConfettiOptions {
  particleCount?: number;
  angle?: number;
  spread?: number;
  startVelocity?: number;
  decay?: number;
  gravity?: number;
  drift?: number;
  colors?: string[];
  origin?: { x: number; y: number };
  shapes?: ('heart' | 'star' | 'circle' | 'square')[];
  scalar?: number;
}

interface ConfettiParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  shape: 'heart' | 'star' | 'circle' | 'square';
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  decay: number;
  gravity: number;
  drift: number;
  wobble: number;
  wobbleSpeed: number;
}

class ConfettiManager {
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private particles: ConfettiParticle[] = [];
  private animationId: number | null = null;

  private initCanvas() {
    if (this.canvas && document.body.contains(this.canvas)) {
      return;
    }

    this.canvas = document.createElement('canvas');
    this.canvas.id = 'romantic-confetti-canvas';
    this.canvas.style.position = 'fixed';
    this.canvas.style.top = '0';
    this.canvas.style.left = '0';
    this.canvas.style.width = '100vw';
    this.canvas.style.height = '100vh';
    this.canvas.style.pointerEvents = 'none';
    this.canvas.style.zIndex = '99999';
    document.body.appendChild(this.canvas);

    this.ctx = this.canvas.getContext('2d');
    this.resize();

    window.addEventListener('resize', this.handleResize);
  }

  private handleResize = () => {
    this.resize();
  };

  private resize() {
    if (!this.canvas) return;
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  private drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string, rot: number) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = color;
    ctx.beginPath();
    const topCurveHeight = size * 0.3;
    ctx.moveTo(0, topCurveHeight);
    ctx.bezierCurveTo(-size / 2, -topCurveHeight, -size, size / 3, 0, size);
    ctx.bezierCurveTo(size, size / 3, size / 2, -topCurveHeight, 0, topCurveHeight);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  private drawStar(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string, rot: number) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      ctx.lineTo(Math.cos(((18 + i * 72) * Math.PI) / 180) * size, -Math.sin(((18 + i * 72) * Math.PI) / 180) * size);
      ctx.lineTo(Math.cos(((54 + i * 72) * Math.PI) / 180) * (size * 0.5), -Math.sin(((54 + i * 72) * Math.PI) / 180) * (size * 0.5));
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  public fire(opts: ConfettiOptions = {}) {
    this.initCanvas();
    if (!this.canvas || !this.ctx) return;

    const count = opts.particleCount ?? 60;
    const angle = ((opts.angle ?? 90) * Math.PI) / 180;
    const spread = ((opts.spread ?? 60) * Math.PI) / 180;
    const startVelocity = opts.startVelocity ?? 35;
    const decay = opts.decay ?? 0.92;
    const gravity = opts.gravity ?? 0.8;
    const drift = opts.drift ?? 0;
    const colors = opts.colors ?? ['#f43f5e', '#ec4899', '#fb7185', '#fbbf24', '#c084fc', '#fbcfe8'];
    const originX = (opts.origin?.x ?? 0.5) * window.innerWidth;
    const originY = (opts.origin?.y ?? 0.5) * window.innerHeight;
    const shapes = opts.shapes ?? ['heart', 'star', 'circle', 'square'];
    const scalar = opts.scalar ?? 1;

    for (let i = 0; i < count; i++) {
      const particleAngle = -angle + (Math.random() - 0.5) * spread;
      const speed = (startVelocity * 0.5 + Math.random() * startVelocity);
      const chosenShape = shapes[Math.floor(Math.random() * shapes.length)];

      this.particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(particleAngle) * speed,
        vy: Math.sin(particleAngle) * speed,
        size: (Math.random() * 8 + 7) * scalar,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: chosenShape,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.2,
        opacity: 1,
        decay: decay - Math.random() * 0.02,
        gravity: gravity + Math.random() * 0.2,
        drift: drift + (Math.random() - 0.5) * 0.2,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: Math.random() * 0.1 + 0.05
      });
    }

    if (!this.animationId) {
      this.animate();
    }
  }

  private animate = () => {
    if (!this.ctx || !this.canvas) return;

    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];

      p.vx *= p.decay;
      p.vy = p.vy * p.decay + p.gravity;
      p.x += p.vx + p.drift;
      p.y += p.vy;
      p.rotation += p.rotationSpeed;
      p.wobble += p.wobbleSpeed;
      p.opacity -= 0.008;

      if (p.opacity <= 0 || p.y > this.canvas.height + 50) {
        this.particles.splice(i, 1);
        continue;
      }

      this.ctx.globalAlpha = Math.max(0, p.opacity);

      if (p.shape === 'heart') {
        this.drawHeart(this.ctx, p.x, p.y, p.size, p.color, p.rotation);
      } else if (p.shape === 'star') {
        this.drawStar(this.ctx, p.x, p.y, p.size, p.color, p.rotation);
      } else if (p.shape === 'circle') {
        this.ctx.fillStyle = p.color;
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2);
        this.ctx.fill();
      } else {
        // square / ribbon
        this.ctx.save();
        this.ctx.translate(p.x, p.y);
        this.ctx.rotate(p.rotation);
        this.ctx.fillStyle = p.color;
        const width = p.size * Math.cos(p.wobble);
        this.ctx.fillRect(-width / 2, -p.size / 2, width, p.size);
        this.ctx.restore();
      }
    }

    this.ctx.globalAlpha = 1;

    if (this.particles.length > 0) {
      this.animationId = requestAnimationFrame(this.animate);
    } else {
      this.animationId = null;
      if (this.canvas) {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      }
    }
  };

  public reset() {
    this.particles = [];
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
    if (this.ctx && this.canvas) {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }
}

export const confettiInstance = new ConfettiManager();

export const triggerConfetti = (opts?: ConfettiOptions) => {
  confettiInstance.fire(opts);
};

export const triggerAnniversaryCelebration = () => {
  // Disparo central inicial con corazones y estrellas
  triggerConfetti({
    particleCount: 80,
    spread: 90,
    origin: { x: 0.5, y: 0.55 },
    shapes: ['heart', 'star', 'circle'],
    colors: ['#f43f5e', '#ec4899', '#fb7185', '#fbbf24', '#c084fc', '#fbcfe8']
  });

  // Ráfagas laterales románticas continuas durante 2.5 segundos
  const end = Date.now() + 2500;
  const colors = ['#f43f5e', '#ec4899', '#fbbf24', '#c084fc', '#fbcfe8'];

  const interval: ReturnType<typeof setInterval> = setInterval(() => {
    if (Date.now() > end) {
      clearInterval(interval);
      return;
    }

    // Lado izquierdo hacia la derecha
    triggerConfetti({
      particleCount: 15,
      angle: 60,
      spread: 55,
      origin: { x: 0.05, y: 0.65 },
      colors,
      shapes: ['heart', 'star', 'circle']
    });

    // Lado derecho hacia la izquierda
    triggerConfetti({
      particleCount: 15,
      angle: 120,
      spread: 55,
      origin: { x: 0.95, y: 0.65 },
      colors,
      shapes: ['heart', 'star', 'circle']
    });
  }, 250);
};
