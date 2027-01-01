import { PROCESS_STEPS } from '../data/portfolio';

export default function Process() {
  return (
    <section id="process">
      <h2>From Idea To <span className="grad-text">Experience.</span></h2>
      <div id="steps">
        {PROCESS_STEPS.map(([title, desc], i) => (
          <article key={title} className="step">
            <b>0{i + 1}</b>
            <div>
              <h3>{title}</h3>
              <p style={{ marginTop: '10px' }}>{desc}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
