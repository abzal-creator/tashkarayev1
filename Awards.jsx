import { TOOLS } from '../data/portfolio';

export default function Tools() {
  return (
    <section id="tools">
      <div className="glow" style={{ left: '-150px', bottom: 0 }} />
      <div style={{ textAlign: 'center' }}>
        <h2>Tools I <span className="grad-text">Create With.</span></h2>
      </div>
      <div id="cloud">
        {TOOLS.map((tool) => (
          <div key={tool} className="tool">
            <span>✦</span>
            {tool}
          </div>
        ))}
      </div>
    </section>
  );
}
