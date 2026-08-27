import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  rotation: number;
  rotationSpeed: number;
  type: 'heart' | 'petal' | 'star';
  color: string;
  wobble: number;
  wobbleSpeed: number;
}

export const ParticleCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const colors = [
      'rgba(244, 114, 182, 0.7)', // Pink
      'rgba(251, 191, 36, 0.65)', // Gold
      'rgba(236, 72, 153, 0.7)', // Rose
      'rgba(192, 132, 252, 0.65)', // Lavender
      'rgba(254, 205, 211, 0.8)' // Soft blush
    ];

    const particles: Particle[] = [];
    const count = Math.min(Math.floor(window.innerWidth / 25), 45);

    const createParticle = (customX?: number, customY?: number, isBurst = false): Particle => {
      const types: ('heart' | 'petal' | 'star')[] = ['heart', 'petal', 'star', 'heart'];
      return {
        x: customX !== undefined ? customX : Math.random() * width,
        y: customY !== undefined ? customY : isBurst ? customY : Math.random() * height,
        size: isBurst ? Math.random() * 14 + 10 : Math.random() * 12 + 8,
        speedY: isBurst ? -(Math.random() * 3 + 1.5) : -(Math.random() * 0.8 + 0.3),
        speedX: (Math.random() - 0.5) * (isBurst ? 3 : 0.8),
        opacity: isBurst ? 0.95 : Math.random() * 0.5 + 0.3,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.03,
        type: types[Math.floor(Math.random() * types.length)],
        color: colors[Math.floor(Math.random() * colors.length)],
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: Math.random() * 0.03 + 0.01
      };
    };

    for (let i = 0; i < count; i++) {
      particles.push(createParticle());
    }

    const drawHeart = (c: CanvasRenderingContext2D, x: number, y: number, size: number, color: string, opacity: number, rot: number) => {
      c.save();
      c.translate(x, y);
      c.rotate(rot);
      c.fillStyle = color;
      c.globalAlpha = opacity;
      c.beginPath();
      const topCurveHeight = size * 0.3;
      c.moveTo(0, topCurveHeight);
      // Top left curve
      c.bezierCurveTo(
        -size / 2, -topCurveHeight,
        -size, size / 3,
        0, size
      );
      // Top right curve
      c.bezierCurveTo(
        size, size / 3,
        size / 2, -topCurveHeight,
        0, topCurveHeight
      );
      c.closePath();
      c.fill();
      c.restore();
    };

    const drawPetal = (c: CanvasRenderingContext2D, x: number, y: number, size: number, color: string, opacity: number, rot: number) => {
      c.save();
      c.translate(x, y);
      c.rotate(rot);
      c.fillStyle = color;
      c.globalAlpha = opacity;
      c.beginPath();
      c.moveTo(0, -size);
      c.quadraticCurveTo(size * 0.8, 0, 0, size);
      c.quadraticCurveTo(-size * 0.8, 0, 0, -size);
      c.closePath();
      c.fill();
      c.restore();
    };

    const drawStar = (c: CanvasRenderingContext2D, x: number, y: number, size: number, color: string, opacity: number, rot: number) => {
      c.save();
      c.translate(x, y);
      c.rotate(rot);
      c.fillStyle = color;
      c.globalAlpha = opacity;
      c.beginPath();
      for (let i = 0; i < 4; i++) {
        c.lineTo(Math.cos(((18 + i * 90) * Math.PI) / 180) * size, -Math.sin(((18 + i * 90) * Math.PI) / 180) * size);
        c.lineTo(Math.cos(((63 + i * 90) * Math.PI) / 180) * (size * 0.35), -Math.sin(((63 + i * 90) * Math.PI) / 180) * (size * 0.35));
      }
      c.closePath();
      c.fill();
      c.restore();
    };

    // Burst on click/touch
    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      const clientX = 'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : (e as MouseEvent).clientY;
      for (let i = 0; i < 8; i++) {
        particles.push(createParticle(clientX, clientY, true));
      }
      if (particles.length > 80) {
        particles.splice(0, 8);
      }
    };

    window.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('touchstart', handlePointerDown);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.wobble += p.wobbleSpeed;
        p.x += p.speedX + Math.sin(p.wobble) * 0.4;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;

        if (p.speedY < -1) {
          // Burst particle decaying
          p.opacity -= 0.008;
          if (p.opacity <= 0) {
            particles.splice(i, 1);
            continue;
          }
        }

        // Reset if went above screen
        if (p.y < -30) {
          p.y = height + 20;
          p.x = Math.random() * width;
          p.opacity = Math.random() * 0.5 + 0.3;
        }

        if (p.type === 'heart') {
          drawHeart(ctx, p.x, p.y, p.size, p.color, p.opacity, p.rotation);
        } else if (p.type === 'petal') {
          drawPetal(ctx, p.x, p.y, p.size, p.color, p.opacity, p.rotation);
        } else {
          drawStar(ctx, p.x, p.y, p.size, p.color, p.opacity, p.rotation);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('touchstart', handlePointerDown);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="particle-canvas"
      className="fixed inset-0 pointer-events-none z-10 w-full h-full"
      style={{ pointerEvents: 'none' }}
    />
  );
};
