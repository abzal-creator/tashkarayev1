import { useEffect, useState } from 'react';
import { NAV_ITEMS } from '../data/portfolio';

export default function Navbar() {
  const [activeHash, setActiveHash] = useState('#hero');
  const [pct, setPct] = useState('00%');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const update = () => {
      let cur = '#hero';
      for (const item of NAV_ITEMS) {
        const el = document.querySelector(item.href);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.48) cur = item.href;
      }
      setActiveHash(cur);
      const pill = document.getElementById('pill');
      const activeLink = document.querySelector(`nav a[data-nav="${cur}"]`);
      if (pill && activeLink && window.innerWidth > 767) {
        pill.style.left = activeLink.offsetLeft + 'px';
        pill.style.width = activeLink.offsetWidth + 'px';
      }
      const h = document.documentElement;
      const max = Math.max(1, h.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, h.scrollTop / max));
      const bar = document.getElementById('bar');
      if (bar) bar.style.transform = `scaleX(${p})`;
      setPct(String(Math.round(p * 100)).padStart(2, '0') + '%');
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    document.fonts?.ready.then(update);
    update();
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);

  useEffect(() => {
    const close = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', close);
    document.body.classList.toggle('menu-open', menuOpen);
    return () => { window.removeEventListener('keydown', close); document.body.classList.remove('menu-open'); };
  }, [menuOpen]);

  return <>
    <div id="bar" />
    <div id="scroll-pct" className="mono">{pct}</div>
    <nav aria-label="Sections" className={menuOpen ? 'menu-open' : ''}>
      <i id="pill" />
      {NAV_ITEMS.map(item => <a key={item.href} href={item.href} data-nav={item.href}
        className={activeHash === item.href ? 'on' : ''} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
    </nav>
    <button className="mobile-menu-toggle" type="button" aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
      aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)}><span /><span /><span /></button>
    <button className={`mobile-menu-backdrop${menuOpen ? ' visible' : ''}`} aria-label="Закрыть меню"
      onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1} />
  </>;
}
