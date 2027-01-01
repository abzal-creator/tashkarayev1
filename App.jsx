import { useEffect, useRef } from 'react';

// Световой узел: 3D-траектория из частиц и символов кода, реагирует на курсор
export default function HeroCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let S = 0, raf = 0, visible = true, mx = 0, my = 0, ax = 0, ay = 0;
    const size = () => {
      const d = Math.min(2, window.devicePixelRatio || 1);
      S = cv.clientWidth; cv.width = cv.height = S * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    const knot = (u) => {
      const r = 2 + Math.cos(3 * u);
      return [r * Math.cos(2 * u), r * Math.sin(2 * u), Math.sin(3 * u) * 1.5];
    };
    const glyphs = ['{', '}', '<', '/>', ';', '()'];
    const draw = (now) => {
      const t = still ? 2 : now / 1000;
      ax += (my - ax) * 0.05; ay += (mx - ay) * 0.05;
      const ry = t * 0.25 + ay, rx = 0.5 + ax;
      const project = ([x, y, z]) => {
        const x1 = x * Math.cos(ry) - z * Math.sin(ry), z1 = x * Math.sin(ry) + z * Math.cos(ry);
        const y1 = y * Math.cos(rx) - z1 * Math.sin(rx), z2 = y * Math.sin(rx) + z1 * Math.cos(rx);
        const k = 9 / (9 + z2);
        return [S / 2 + x1 * k * S * 0.135, S / 2 + y1 * k * S * 0.135, k];
      };
      ctx.clearRect(0, 0, S, S);
      ctx.globalCompositeOperation = 'lighter';
      // пучок световых линий
      for (let s = 0; s < 9; s++) {
        const off = (s - 4) * 0.075;
        ctx.beginPath();
        for (let i = 0; i <= 220; i++) {
          const u = (i / 220) * Math.PI * 2, p = knot(u);
          const w = 1 + off * Math.sin(u * 5 + t * 2);
          const [x, y] = project([p[0] * w, p[1] * w, p[2] + off * Math.cos(u * 4 - t)]);
          i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.strokeStyle = s % 4 ? 'rgba(140,123,255,.28)' : 'rgba(255,138,102,.5)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      // бегущие искры
      for (let i = 0; i < 150; i++) {
        const [x, y, k] = project(knot((i / 150) * Math.PI * 2 + t * (i % 3 ? 0.12 : 0.3)));
        ctx.fillStyle = i % 5 ? '#b7adff' : '#ff8a66';
        ctx.globalAlpha = Math.min(1, k * k * 0.6);
        ctx.beginPath(); ctx.arc(x, y, (i % 15 ? 1.3 : 3.4) * k, 0, Math.PI * 2); ctx.fill();
      }
      ctx.font = '600 15px "JetBrains Mono", monospace';
      glyphs.forEach((g, i) => {
        const a = t * 0.18 + (i * Math.PI) / 3;
        const [x, y, k] = project([Math.cos(a) * 3.3, Math.sin(a * 2 + i) * 1.2, Math.sin(a) * 3.3]);
        ctx.globalAlpha = Math.min(1, Math.max(0.15, k - 0.35));
        ctx.fillStyle = '#f6f4ff'; ctx.fillText(g, x, y);
      });
      ctx.globalAlpha = 1;
    };
    const loop = (now) => { if (visible) draw(now); raf = requestAnimationFrame(loop); };
    const move = (e) => { mx = (e.clientX / window.innerWidth - 0.5) * 1.2; my = (e.clientY / window.innerHeight - 0.5) * 0.9; };
    const resize = () => { size(); if (still) draw(0); };
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    resize(); io.observe(cv);
    window.addEventListener('resize', resize);
    if (!still) { window.addEventListener('pointermove', move, { passive: true }); raf = requestAnimationFrame(loop); }
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('resize', resize); window.removeEventListener('pointermove', move); };
  }, []);
  return <canvas ref={ref} style={{ width: '100%', height: '100%', display: 'block' }} />;
}
