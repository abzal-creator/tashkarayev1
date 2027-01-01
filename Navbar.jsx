import { useRef } from 'react';
import { CHIPS } from '../data/portfolio';
import { PHOTO } from '../data/photo';

const BIO_TEXT =
  "I'm Abzal, a backend and creative developer who loves modern web design and interactive websites. I build with HTML, CSS, JavaScript and React, with a focus on backend development.";

function DraggableChip({ label }) {
  const pos = useRef({ x: 0, y: 0, sx: 0, sy: 0 });

  const onPointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    pos.current.sx = e.clientX - pos.current.x;
    pos.current.sy = e.clientY - pos.current.y;
    e.currentTarget.style.zIndex = '10';
  };

  const onPointerMove = (e) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    pos.current.x = e.clientX - pos.current.sx;
    pos.current.y = e.clientY - pos.current.sy;
    e.currentTarget.style.translate = `${pos.current.x}px ${pos.current.y}px`;
  };

  const onPointerUp = (e) => {
    e.currentTarget.style.zIndex = '';
  };

  return (
    <span
      className="chip"
      data-cur="DRAG"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
    >
      {label}
    </span>
  );
}

export default function About() {
  const words = BIO_TEXT.split(' ');

  return (
    <section id="about">
      <h2>Hello, I&apos;m <span className="grad-text">Abzal.</span></h2>
      <h3>Abzal Tashkarayev</h3>
      <div className="about">
        <div>
          <p id="bio">
            {words.map((w, i) => (
              <span key={i}>
                <span className="w">{w}</span>
                {i < words.length - 1 ? ' ' : ''}
              </span>
            ))}
          </p>
          <p className="mono" style={{ color: 'var(--m)', margin: '38px 0 14px' }}>
            Things I&apos;m into — drag them around
          </p>
          <div className="row" id="chips">
            {CHIPS.map((c) => (
              <DraggableChip key={c} label={c} />
            ))}
          </div>
        </div>
        <div className="photo-wrap">
          <div className="photo"><img src={PHOTO} alt="Abzal Tashkarayev" /></div>
        </div>
      </div>
    </section>
  );
}
