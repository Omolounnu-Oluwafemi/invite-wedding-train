import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { MESSAGES, COUPLE, GROUPS } from '../config';
import { reducedMotion } from '../effects';

// Split a paragraph into sentences, keeping the punctuation.
const sentences = (text) => text.split(/(?<=[.!?:])\s+/).filter(Boolean);

// Wrap the highlight phrases found in a sentence in <mark>.
function withHighlights(text, phrases) {
  const parts = [];
  let rest = text;
  let key = 0;
  while (rest) {
    let hit = null;
    for (const ph of phrases) {
      const at = rest.indexOf(ph);
      if (at >= 0 && (!hit || at < hit.at)) hit = { at, ph };
    }
    if (!hit) {
      parts.push(rest);
      break;
    }
    if (hit.at) parts.push(rest.slice(0, hit.at));
    parts.push(
      <mark key={key++} className="hl">
        {hit.ph}
        <i aria-hidden="true">✦</i>
      </mark>
    );
    rest = rest.slice(hit.at + hit.ph.length);
  }
  return parts;
}

const STEP_MS = 520; // gap between sentences lighting up when several are in view

export default function Letter({ name, team, role, onYes, onAgain, scroller }) {
  const m = MESSAGES[team];
  const group = GROUPS[team];
  const [said, setSaid] = useState(false);

  // Reading items in order: the salute, every sentence, then the question.
  const paras = [[m.salute(name)], ...m.body.map(sentences)];
  const total = paras.reduce((n, p) => n + p.length, 0) + 1;
  const questionIdx = total - 1;

  const [lit, setLit] = useState(0);      // how many items are lit so far
  const [nudge, setNudge] = useState(false);
  const target = useRef(0);               // how many items have reached eye level
  const items = useRef([]);
  const letterBox = useRef(null);
  const dot = useRef(null);

  // Work out how far down the reader has got.
  useEffect(() => {
    const box = scroller?.current;
    if (reducedMotion()) {
      setLit(total);
      return;
    }

    const measure = () => {
      const line = window.innerHeight * 0.62;
      let n = 0;
      for (const el of items.current) {
        if (el && el.getBoundingClientRect().top < line) n++;
        else break;
      }
      target.current = Math.max(target.current, n);
      if (box) setNudge(box.scrollTop < 30 && box.scrollHeight - box.clientHeight > 60);
    };

    // light one more item at a time, so they never all appear at once
    const tick = setInterval(() => {
      setLit((l) => (l < target.current ? l + 1 : l));
    }, STEP_MS);

    // keep measuring while the letter rises in, then on scroll
    let frames = 0;
    let raf = requestAnimationFrame(function loop() {
      measure();
      if (++frames < 90) raf = requestAnimationFrame(loop);
    });
    box?.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);

    return () => {
      clearInterval(tick);
      cancelAnimationFrame(raf);
      box?.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, [scroller, total]);

  // Move the gold dot beside the sentence being read.
  useLayoutEffect(() => {
    const cur = items.current[Math.min(lit, questionIdx) - 1];
    if (!dot.current || !letterBox.current || !cur || lit > questionIdx) {
      if (dot.current) dot.current.style.opacity = '0';
      return;
    }
    const top = cur.getBoundingClientRect().top - letterBox.current.getBoundingClientRect().top;
    dot.current.style.opacity = '1';
    dot.current.style.transform = `translateY(${top}px)`;
  }, [lit, questionIdx]);

  const climax = lit > questionIdx;
  let idx = 0;
  const cls = (i) => `s${i < lit ? ' on' : ''}${i === lit - 1 ? ' cur' : ''}`;

  return (
    <div className={`msg${climax ? ' climax' : ''}`}>
      <svg className="flor br" viewBox="0 0 120 120" aria-hidden="true">
        <use href="#florArt" />
      </svg>

      <div className="letter" ref={letterBox}>
        <span className="reading-dot" ref={dot} aria-hidden="true" />
        {paras.map((p, pi) => (
          <p key={pi} className={pi === 0 ? 'salute' : undefined}>
            {p.map((text, si) => {
              const i = idx++;
              return (
                <span key={si}>
                  <span className={cls(i)} ref={(el) => (items.current[i] = el)}>
                    {pi === 0 ? text : withHighlights(text, m.highlights || [])}
                  </span>
                  {si < p.length - 1 ? ' ' : ''}
                </span>
              );
            })}
          </p>
        ))}
      </div>

      <div className="letter-question" ref={(el) => (items.current[questionIdx] = el)}>
        <p className="ask1">{role ? 'Will you be my' : m.askSmall}</p>
        <p className="ask2">{role ? `${role}?` : m.askBig}</p>
      </div>

      <div className="after">
        <div className="letter-signoff">
          <span>WITH LOVE,</span>
          <p className="sign">{m.signOff}</p>
        </div>

        <div className="letter-bottom-emblem">✧</div>

        {said ? (
          <div className="said-yes">
            <p className="done" role="status">{m.thanks(name)}</p>
            {group?.link && (
              <a className="btn yes join" href={group.link} target="_blank" rel="noopener noreferrer">
                {group.button}
                <span aria-hidden="true"> →</span>
              </a>
            )}
          </div>
        ) : (
          <button
            className="btn yes"
            type="button"
            onClick={() => {
              setSaid(true);
              onYes();
            }}
          >
            {m.yes}
            <span aria-hidden="true"> ♡</span>
          </button>
        )}

        <button className="ghost" type="button" onClick={onAgain}>
          Open the envelope again
        </button>

        <p className="letter-footer">
          {COUPLE.groom} &amp; {COUPLE.bride}
        </p>
        <img className="eternal-banner" src="/eternal-love.jpg" alt="Eternal Love" draggable="false" />
      </div>

      {createPortal(
        <button
          type="button"
          className={`read-on${nudge ? ' show' : ''}`}
          aria-label="Keep reading"
          tabIndex={nudge ? 0 : -1}
          onClick={() => scroller?.current?.scrollBy({ top: window.innerHeight * 0.5, behavior: 'smooth' })}
        >
          <span>keep reading</span>
          <i aria-hidden="true">⌄</i>
        </button>,
        document.body
      )}
    </div>
  );
}
