import { useMemo } from 'react';

const HEART = 'M12 21 C5 16 0 12 0 6.5 C0 3 2.8 0 6.3 0 C8.8 0 10.8 1.4 12 3.4 C13.2 1.4 15.2 0 17.7 0 C21.2 0 24 3 24 6.5 C24 12 19 16 12 21Z';
const r = (a, b) => a + Math.random() * (b - a);

// Twinkling bokeh lights, soft hearts and a light sweep behind the letter.
export default function GlowLights({ active, bride, seed }) {
  const items = useMemo(() => {
    const dots = Array.from({ length: 16 }, () => ({ size: r(18, 88), left: r(-8, 92), top: r(-5, 95), t: r(2.5, 6), dl: r(0, 4) }));
    const hearts = Array.from({ length: 9 }, () => ({ size: r(14, 40), left: r(0, 92), top: r(0, 95), t: r(3, 6), dl: r(0, 4) }));
    return { dots, hearts };
    // seed changes each time a letter opens, so the lights move around
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seed]);

  const heartFill = bride ? 'rgba(255,255,255,.75)' : 'rgba(255,240,210,.7)';

  return (
    <div className="glowfx" aria-hidden="true">
      {active && (
        <>
          <i className="sweep" />
          {items.dots.map((d, i) => (
            <i
              key={`d${i}`}
              className="bk"
              style={{ left: `${d.left}%`, top: `${d.top}%`, width: d.size, height: d.size, '--t': `${d.t.toFixed(1)}s`, '--dl': `-${d.dl.toFixed(1)}s` }}
            />
          ))}
          {items.hearts.map((h, i) => (
            <i
              key={`h${i}`}
              className="bkh"
              style={{ left: `${h.left}%`, top: `${h.top}%`, width: h.size, height: h.size * 0.92, '--t': `${h.t.toFixed(1)}s`, '--dl': `-${h.dl.toFixed(1)}s` }}
            >
              <svg viewBox="0 0 24 22"><path d={HEART} fill={heartFill} /></svg>
            </i>
          ))}
        </>
      )}
    </div>
  );
}
