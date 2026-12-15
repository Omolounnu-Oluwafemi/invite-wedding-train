import { useEffect, useRef, useState } from 'react';
import { MESSAGES, REVEAL_TEXT } from '../config';
import { reducedMotion } from '../effects';

// The title sequence shown before the letter. Each piece arrives in turn
// (timings live in index.css under "Reveal"); the button lets the guest
// move on to the letter once everything has landed.
export default function Reveal({ name, team, role, onDone }) {
  const [leaving, setLeaving] = useState(false);
  const m = MESSAGES[team];
  const eyebrow = REVEAL_TEXT.eyebrow;
  const done = useRef(onDone);
  done.current = onDone;

  useEffect(() => {
    if (!leaving) return;
    const t = setTimeout(() => done.current(), reducedMotion() ? 0 : 900);
    return () => clearTimeout(t);
  }, [leaving]);

  return (
    <div
      className={`reveal ${team === 'bride' ? 'bride' : 'groom'}${leaving ? ' leaving' : ''}`}
      role="dialog"
      aria-label={`${eyebrow} ${name}`}
    >
      <div className="reveal-inner">
        <div className="rv-emblem" aria-hidden="true">
          <span className="rv-halo" />
          <span className="rv-ring" />
          {Array.from({ length: 10 }, (_, i) => (
            <i key={i} className="rv-spark" style={{ '--a': `${i * 36}deg`, '--d': `${(i % 3) * 0.06}s` }}>✦</i>
          ))}
          <img className="rv-logo" src="/logo.png" alt="" draggable="false" />
          <span className="rv-comet" />
        </div>

        <p className="rv-eyebrow" aria-hidden="true">
          {[...eyebrow].map((ch, i) => (
            <span key={i} style={{ '--i': i }}>{ch === ' ' ? ' ' : ch}</span>
          ))}
        </p>

        <h1 className="rv-name" style={{ '--len': name.length }}>
          <span className="rv-ink">{name}</span>
          <span className="rv-shine" aria-hidden="true">{name}</span>
        </h1>

        <div className="rv-divider" aria-hidden="true">
          <span />
          <i>❧</i>
          <span />
        </div>

        {/* <span className={`rv-team${role ? ' role' : ''}`}>{role || m.team}</span> */}

        <button className="rv-open" type="button" onClick={() => setLeaving(true)} disabled={leaving}>
          {REVEAL_TEXT.button}
          <span aria-hidden="true">✉</span>
        </button>
      </div>
    </div>
  );
}
