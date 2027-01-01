import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CERTIFICATES } from '../data/portfolio';

export default function Awards({ hasGSAP }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(hasGSAP);
  const [lightbox, setLightbox] = useState(null);
  const seenRef = useRef(false);
  const stageRef = useRef(null);
  const sectionRef = useRef(null);
  const slideRefs = useRef([]);

  const show = useCallback(
    (nextIdx, dir = 1) => {
      const target = (nextIdx + CERTIFICATES.length) % CERTIFICATES.length;
      if (target === index) return;
      setIndex(target);
      const slideEl = slideRefs.current[target];
      if (hasGSAP && slideEl) {
        gsap.fromTo(
          slideEl,
          { x: 110 * dir, rotationY: 22 * dir, scale: 0.88, opacity: 0, filter: 'blur(8px)' },
          { x: 0, rotationY: 0, scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.85, ease: 'power3.out' }
        );
        const infoChildren = slideEl.querySelectorAll('.slide-info > *');
        gsap.fromTo(
          infoChildren,
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.08, delay: 0.18, duration: 0.6, ease: 'power2.out' }
        );
      }
    },
    [hasGSAP, index]
  );

  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec) return;
    const obs = new IntersectionObserver((entries) => {
      seenRef.current = entries[0].isIntersecting;
    });
    obs.observe(sec);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      if (playing && seenRef.current && !stageRef.current?.matches(':hover') && !lightbox) {
        show(index + 1, 1);
      }
    }, 4800);
    return () => clearInterval(id);
  }, [playing, index, lightbox, show]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <section id="awards" ref={sectionRef}>
        <div className="glow" style={{ right: '-180px', top: '20%' }} />
        <h2>Achievements &amp; <span className="grad-text">Certificates</span></h2>

        <div id="stage" ref={stageRef}>
          {CERTIFICATES.map((cert, i) => (
            <article
              key={cert.title}
              ref={(el) => (slideRefs.current[i] = el)}
              className={`slide${i === index ? ' on' : ''}`}
            >
              <div className="doc-tilt">
                <div className="doc" data-cur={cert.img ? 'ZOOM' : undefined}>
                  {cert.img ? (
                    <img
                      src={cert.img}
                      alt={cert.alt}
                      onClick={() => setLightbox({ src: cert.img, alt: cert.alt })}
                    />
                  ) : (
                    <div className="prize">
                      <b>{cert.prizeValue}</b>
                      {cert.prizeLabel}
                    </div>
                  )}
                </div>
              </div>
              <div className="slide-info">
                <h3>{cert.title}</h3>
                <p className="slide-org">{cert.org}</p>
                <p className="slide-desc">{cert.desc}</p>
                <p className="slide-date">{cert.date}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="awards-ctrl">
          <button className="btn ghost mag" id="prev" onClick={() => show(index - 1, -1)}>
            ← Previous
          </button>
          <div className="dots" id="dots" aria-label="Slide indicators">
            {CERTIFICATES.map((c, i) => (
              <button
                key={c.title}
                className={`dot${i === index ? ' on' : ''}`}
                aria-label={`Certificate ${i + 1}`}
                onClick={() => show(i, i > index ? 1 : -1)}
              />
            ))}
          </div>
          <span id="count" className="mono" style={{ minWidth: '4.5em', textAlign: 'center' }}>
            {index + 1} / {CERTIFICATES.length}
          </span>
          <button className="btn ghost mag" id="next" onClick={() => show(index + 1, 1)}>
            Next →
          </button>
          <button className="btn mag" id="play" onClick={() => setPlaying((p) => !p)}>
            {playing ? 'Pause' : 'Play'}
          </button>
        </div>
      </section>

      <div
        id="lb"
        role="dialog"
        aria-modal="true"
        aria-label="Certificate preview"
        className={lightbox ? 'open' : ''}
        onClick={() => setLightbox(null)}
      >
        {lightbox && <img id="lb-img" src={lightbox.src} alt={lightbox.alt} />}
      </div>
    </>
  );
}
