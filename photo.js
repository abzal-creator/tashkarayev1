import { useState } from 'react';
import { SERVICES } from '../data/portfolio';

export default function Services() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="work">
      <h2>Turning Ideas <span className="grad-text">Into Digital.</span></h2>
      <div id="servs">
        {SERVICES.map(([title, desc], i) => {
          const isOpen = openIndex === i;
          return (
            <button
              key={title}
              className={`serv${isOpen ? ' open' : ''}`}
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(i)}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') setOpenIndex(i);
              }}
            >
              <div className="serv-head">
                <div className="serv-left">
                  <span className="serv-num">0{i + 1}</span>
                  <h3>{title}</h3>
                </div>
                <span className="serv-icon">+</span>
              </div>
              <p>{desc}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
