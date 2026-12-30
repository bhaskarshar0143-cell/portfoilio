import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

const SPARK_COLORS = ['#f59ab5', '#c9d8f5', '#fbe08a'];

export function CanvasBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let particles: Particle[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = window.innerWidth < 720 ? 28 : 54;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: Math.random() * 0.36 - 0.18,
        vy: Math.random() * 0.36 - 0.18,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReduced) {
          p.x = (p.x + p.vx + canvas.width) % canvas.width;
          p.y = (p.y + p.vy + canvas.height) % canvas.height;
        }
        ctx.fillStyle = 'rgba(38, 38, 42, 0.28)';
        ctx.fillRect(p.x, p.y, 2.5, 2.5);

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 105) {
            ctx.strokeStyle = 'rgba(38, 38, 42, 0.09)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    resize();
    draw();

    const onResize = () => {
      resize();
      if (prefersReduced) draw();
    };

    const onClick = (e: MouseEvent) => {
      if (prefersReduced) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }

      const nodes: HTMLSpanElement[] = [];
      for (let i = 0; i < 8; i++) {
        const angle = (i * Math.PI) / 4;
        const spark = document.createElement('span');
        spark.className = 'click-spark';
        spark.setAttribute('aria-hidden', 'true');
        spark.style.left = `${e.clientX - 4}px`;
        spark.style.top = `${e.clientY - 4}px`;
        spark.style.backgroundColor = SPARK_COLORS[i % SPARK_COLORS.length];
        spark.style.setProperty('--sx', `${Math.cos(angle) * 44}px`);
        spark.style.setProperty('--sy', `${Math.sin(angle) * 44}px`);
        document.body.appendChild(spark);
        nodes.push(spark);
      }
      window.setTimeout(() => {
        nodes.forEach((n) => n.remove());
      }, 660);
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('click', onClick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
