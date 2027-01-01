import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AmbientBg from './components/AmbientBg';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Tools from './components/Tools';
import Services from './components/Services';
import Process from './components/Process';
import Awards from './components/Awards';
import Contact from './components/Contact';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = !reducedMotion;

  useEffect(() => {
    if (!hasGSAP) return;

    const ctx = gsap.context(() => {
      const st = (t, extra = {}) => ({ trigger: t, start: 'top 78%', ...extra });

      // 1. Cinematic Preloader + Hero Entrance
      const tl = gsap.timeline({ paused: true });
      window.addEventListener('intro:done', () => tl.play(), { once: true });
      tl.from('#hero .ch', { yPercent: 115, rotateX: -75, opacity: 0, stagger: 0.026, duration: 0.85, ease: 'back.out(1.6)' }, 0.15)
        .from('#hero .hero-kicker,#hero .hero-subkicker,#hero .status,#hero .hero-desc,#hero .row .btn,#hero .hero-stat', { y: 26, opacity: 0, stagger: 0.06, duration: 0.7, ease: 'power3.out' }, '-=0.65')
        .from('#cube', { opacity: 0, scale: 0.82, duration: 1.1, ease: 'power3.out' }, '-=0.75');

      // Ambient float & scroll parallax
      gsap.to('#obj', { y: -16, yoyo: true, repeat: -1, duration: 2.6, ease: 'sine.inOut' });
      gsap.to('.glow', { xPercent: 22, yPercent: -18, scale: 1.25, yoyo: true, repeat: -1, duration: 8, ease: 'sine.inOut' });
      gsap.to('#obj', { yPercent: 14, scale: 0.92, scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1 } });

      // 2. About blur-to-focus + photo reveal
      gsap.from('.w', { opacity: 0.14, filter: 'blur(4px)', y: 8, stagger: 0.035, scrollTrigger: { trigger: '#bio', start: 'top 86%', end: 'bottom 78%', scrub: true } });
      gsap.from('.photo', { clipPath: 'inset(100% 0 0 0)', scale: 1.08, duration: 1.15, ease: 'power4.out', scrollTrigger: st('.photo') });

      // 3. Tools scatter-to-grid
      gsap.from('.tool', {
        x: () => gsap.utils.random(-260, 260),
        y: () => gsap.utils.random(-160, 160),
        rotate: () => gsap.utils.random(-45, 45),
        scale: 0.7,
        opacity: 0,
        scrollTrigger: { trigger: '#tools', start: 'top 85%', end: 'top 22%', scrub: 1 },
      });

      // 4. Services alternate 3D slide-in
      document.querySelectorAll('.serv').forEach((s, i) =>
        gsap.from(s, { x: i % 2 ? 120 : -120, rotationY: i % 2 ? -10 : 10, opacity: 0, scrollTrigger: { trigger: s, start: 'top 94%', end: 'top 70%', scrub: 1 } })
      );

      // 5. Process sticky stack depth
      const steps = [...document.querySelectorAll('.step')];
      steps.slice(0, -1).forEach((s, i) =>
        gsap.to(s, {
          scale: 0.9 + i * 0.022,
          rotate: i % 2 ? 1.2 : -1.2,
          opacity: 0.65 + i * 0.06,
          scrollTrigger: { trigger: steps[i + 1], start: 'top 82%', end: 'top 28%', scrub: true },
        })
      );

      // 6. Contact random letter drop
      const small = window.innerWidth < 800;
      gsap.from('#contact .ch', {
        x: () => gsap.utils.random(small ? -70 : -220, small ? 70 : 220),
        y: () => gsap.utils.random(small ? -90 : -200, small ? 90 : 200),
        rotate: () => gsap.utils.random(small ? -35 : -90, small ? 35 : 90),
        scale: small ? 1.5 : 2.2,
        opacity: 0,
        filter: small ? 'blur(6px)' : 'blur(14px)',
        duration: small ? 0.55 : 0.75,
        stagger: small ? 0.028 : 0.045,
        ease: 'expo.out',
        clearProps: 'transform,opacity,filter',
        scrollTrigger: { trigger: '#contact h2', start: 'top 82%', once: true },
      });
    });

    // Pointer fine interactions (cursor, magnetic buttons, 3D tilt)
    let cleanPointer = () => {};
    if (window.matchMedia('(pointer:fine)').matches) {
      const cur = document.getElementById('cur');
      const dot = document.getElementById('cur-dot');
      const lbl = cur?.querySelector('span');
      const cx = gsap.quickTo(cur, 'x', { duration: 0.22, ease: 'power3.out' });
      const cy = gsap.quickTo(cur, 'y', { duration: 0.22, ease: 'power3.out' });
      const dx = gsap.quickTo(dot, 'x', { duration: 0.06 });
      const dy = gsap.quickTo(dot, 'y', { duration: 0.06 });

      const onMove = (e) => {
        if (!cur || !dot) return;
        cur.style.opacity = '1';
        dot.style.opacity = '1';
        cx(e.clientX);
        cy(e.clientY);
        dx(e.clientX);
        dy(e.clientY);
        
        
        const t = e.target.closest('[data-cur],a,button,.chip,.tool,.doc img');
        const custom = t?.dataset?.cur;
        if (custom) {
          cur.className = 'active';
          if (lbl) lbl.textContent = custom;
        } else if (t) {
          cur.className = 'ring';
          if (lbl) lbl.textContent = '';
        } else {
          cur.className = '';
          if (lbl) lbl.textContent = '';
        }
      };
      window.addEventListener('pointermove', onMove, { passive: true });

      const mags = [...document.querySelectorAll('.mag')];
      mags.forEach((b) => {
        b.onpointermove = (e) => {
          const r = b.getBoundingClientRect();
          gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.32, y: (e.clientY - r.top - r.height / 2) * 0.42, duration: 0.3, ease: 'power2.out' });
        };
        b.onpointerleave = () => gsap.to(b, { x: 0, y: 0, ease: 'elastic.out(1,.4)', duration: 0.8 });
      });

      const cards = [...document.querySelectorAll('.doc,.photo')];
      cards.forEach((card) => {
        card.onpointermove = (e) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          card.style.setProperty('--mx', px * 100 + '%');
          card.style.setProperty('--my', py * 100 + '%');
          card.style.transform = `rotateY(${(px - 0.5) * 14}deg) rotateX(${(0.5 - py) * 14}deg)`;
        };
        card.onpointerleave = () => {
          card.style.transform = '';
        };
      });

      cleanPointer = () => window.removeEventListener('pointermove', onMove);
    }

    return () => {
      ctx.revert();
      cleanPointer();
    };
  }, [hasGSAP]);

  return (
    <>
      <AmbientBg reducedMotion={reducedMotion} />
      <Preloader />
      <div id="cur"><span /></div>
      <div id="cur-dot" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Tools />
        <Services />
        <Process />
        <Awards hasGSAP={hasGSAP} />
        <Contact />
      </main>
    </>
  );
}
