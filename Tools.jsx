import { useEffect, useRef, useState } from 'react';

const finish = () => window.dispatchEvent(new Event('intro:done'));
const clamp = (v) => Math.min(1, Math.max(0, v));

export default function Preloader() {
  const ref = useRef(null);
  const skip = useRef(false);
  const [done, setDone] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    if (done) { finish(); return; }
    const cv = ref.current, ctx = cv.getContext('2d');
    const W = window.innerWidth, H = window.innerHeight;
    const N = W < 700 ? 550 : 1100;
    cv.width = W; cv.height = H;
    ctx.fillStyle = '#0c0a1d'; ctx.fillRect(0, 0, W, H);

    const sample = (draw) => {
      const o = document.createElement('canvas'); o.width = W; o.height = H;
      const c = o.getContext('2d');
      c.translate(W / 2, H / 2); draw(c);
      const d = c.getImageData(0, 0, W, H).data, pts = [];
      for (let y = 0; y < H; y += 4) for (let x = 0; x < W; x += 4)
        if (d[(y * W + x) * 4 + 3] > 128) pts.push([x - W / 2, y - H / 2]);
      return Array.from({ length: N }, (_, i) => pts[Math.floor((i * pts.length) / N)] || [0, 0]);
    };
    // окно редактора кода
    const editor = sample((c) => {
      const w = Math.min(W * 0.82, 560), h = w * 0.62, x = -w / 2, y = -h / 2;
      c.lineWidth = 5; c.strokeRect(x, y, w, h); c.fillRect(x, y + h * 0.14, w, 4);
      [0, 1, 2].forEach((i) => c.fillRect(x + 16 + i * 20, y + h * 0.05, 9, 9));
      [[0, 0.34], [1, 0.52], [2, 0.4], [2, 0.6], [1, 0.28], [0, 0.18]].forEach(([tab, len], i) =>
        c.fillRect(x + w * (0.08 + tab * 0.07), y + h * (0.26 + i * 0.11), w * len, 7));
    });
    const name = sample((c) => {
      c.font = `800 ${Math.min(W * 0.16, 180)}px Unbounded, system-ui, sans-serif`;
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('ABZAL', 0, 0);
    });
    const ps = editor.map(() => {
      const a = Math.random() * Math.PI * 2, r = 80 + Math.random() * Math.max(W, H) * 0.6;
      return { x: Math.cos(a) * r, y: Math.sin(a) * r * 0.6, z: (Math.random() - 0.5) * 900, px: 0, py: 0 };
    });

    let raf, start, opened, last;
    const frame = (now) => {
      start ??= now;
      const t = (now - start) / 1000;
      const f = Math.min(12, (now - (last ?? now - 16.7)) / 16.7); // не зависит от частоты кадров
      last = now;
      if (opened === undefined && (t > 3.3 || skip.current)) { opened = now; finish(); }
      const open = opened === undefined ? 0 : clamp((now - opened) / 800);

      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = 'rgba(12,10,29,.32)';
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      ps.forEach((p, i) => {
        const ox = p.px, oy = p.py;
        if (t < 1) { // вихрь
          const s = (0.012 + 0.02 * t) * f, cos = Math.cos(s), sin = Math.sin(s);
          [p.x, p.z] = [p.x * cos - p.z * sin, p.x * sin + p.z * cos];
        } else {
          const [tx, ty] = t < 2.25 ? editor[i] : name[i];
          const e = 1 - Math.pow(0.93 - (i % 7) * 0.008, f);
          p.x += (tx - p.x) * e; p.y += (ty - p.y) * e; p.z *= Math.pow(0.9, f);
        }
        const k = 700 / Math.max(150, 700 + p.z);
        p.px = W / 2 + p.x * k; p.py = H / 2 + p.y * k;
        ctx.strokeStyle = i % 5 ? '#8c7bff' : '#ff8a66';
        ctx.lineWidth = 2 * k;
        ctx.beginPath(); // след движения
        ctx.moveTo(t ? ox || p.px : p.px, t ? oy || p.py : p.py);
        ctx.lineTo(p.px + 1.5, p.py);
        ctx.stroke();
      });
      // световые связи между соседними частицами
      const links = clamp(1.6 - t);
      if (links) {
        ctx.lineWidth = 0.6; ctx.strokeStyle = `rgba(183,173,255,${0.35 * links})`;
        ctx.beginPath();
        for (let i = 0; i < 160; i++) for (let j = i + 1; j < 160; j++) {
          const a = ps[i], b = ps[j];
          if (Math.abs(a.px - b.px) < 70 && Math.abs(a.py - b.py) < 70) { ctx.moveTo(a.px, a.py); ctx.lineTo(b.px, b.py); }
        }
        ctx.stroke();
      }
      if (open) { // главная раскрывается через расширяющийся портал
        const R = open * open * Math.hypot(W, H) * 0.6;
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = '#000';
        ctx.beginPath(); ctx.arc(W / 2, H / 2, R, 0, Math.PI * 2); ctx.fill();
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = `rgba(255,138,102,${1 - open})`; ctx.lineWidth = 3;
        ctx.stroke();
      }
      if (open < 1) raf = requestAnimationFrame(frame);
      else setDone(true);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [done]);

  if (done) return null;
  return (
    <div id="load">
      <canvas ref={ref} aria-hidden="true" />
      <button type="button" className="skip" onClick={() => (skip.current = true)}>Skip intro</button>
    </div>
  );
}
