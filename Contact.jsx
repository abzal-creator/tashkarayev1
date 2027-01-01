import HeroCanvas from './HeroCanvas';

const SplitLine = ({ text, accent = false }) => (
  <span className={`line${accent ? ' line-accent' : ''}`}>
    {[...text].map((c, i) => (
      <span key={i} className="ch">
        {c === ' ' ? '\u00A0' : c}
      </span>
    ))}
  </span>
);

export default function Hero() {
  return (
    <>
      <section id="hero">
        <div className="glow" style={{ right: '-140px', top: 0 }} />
        <div className="glow" style={{ left: '-200px', bottom: '-120px', opacity: 0.55 }} />
        <div>
          <p className="hero-kicker">ABZAL TASHKARAYEV</p>
          <p className="hero-subkicker">Backend &amp; Creative Developer</p>
          <div className="status"><i />Available for projects</div>
          <h1>
            <SplitLine text="CREATIVE" />
            <SplitLine text="MIND." accent />
            <SplitLine text="DEVELOPER." />
          </h1>
          <p className="hero-desc">Backend Developer crafting digital experiences.</p>
          <div className="row">
            <a className="btn mag" href="#about" data-cur="EXPLORE">Explore</a>
            <a className="btn ghost mag" href="#contact" data-cur="HELLO">Contact</a>
          </div>
          <div className="hero-meta">
            <div className="hero-stat"><b>240h+</b><span>Full Stack Program</span></div>
            <div className="hero-stat"><b>5×</b><span>Awards &amp; Certificates</span></div>
            <div className="hero-stat"><b>60fps</b><span>Motion &amp; GSAP Craft</span></div>
          </div>
        </div>
        <div id="obj" aria-hidden="true">
          <div id="cube"><HeroCanvas /></div>
        </div>
        <a href="#about" className="scroll-cue mono" aria-label="Scroll down">
          <i />
          <span>SCROLL</span>
        </a>
      </section>

      <div className="marquee-wrap" aria-hidden="true">
        <div className="marquee-track">
          <span>BACKEND DEVELOPMENT</span><span>INTERACTIVE MOTION</span><span>GSAP &amp; SCROLLTRIGGER</span>
          <span>3D WEB EXPERIENCES</span><span>CREATIVE UI/UX</span><span>RESPONSIVE PRECISION</span>
          <span>BACKEND DEVELOPMENT</span><span>INTERACTIVE MOTION</span><span>GSAP &amp; SCROLLTRIGGER</span>
          <span>3D WEB EXPERIENCES</span><span>CREATIVE UI/UX</span><span>RESPONSIVE PRECISION</span>
        </div>
      </div>
    </>
  );
}
