
import { forwardRef } from 'react';
import { ENVELOPE_TEXT } from '../config';

const Envelope = forwardRef(function Envelope({ opened, onOpen }, ref) {
  return (
    <div className="stage">
      <div className="env" ref={ref}>
        <p className="top">{ENVELOPE_TEXT.top}</p>

        <div className="back tex" />

        <div className="card">
          <div className="card-inner">
            <span className="card-kicker">A CELEBRATION OF LOVE</span>
            <div className="card-flourish">✧</div>
            <p>{ENVELOPE_TEXT.card}</p>
            <span className="card-rule" />
            <small>FOREVER BEGINS HERE</small>
          </div>
        </div>

        <div className="pocket tex" />
        <div className="flapshade" />

        <div className="flap">
          <i className="f tex" />
          <i className="b tex" />
        </div>

        <div className="envelope-brand">
          <span className="brand-initials">O <i>&amp;</i> O</span>
          <span className="brand-caption">ETERNAL LOVE</span>
        </div>

        {/* Champagne satin ribbon */}
        <i className="tw h hl" />
        <i className="tw h hr" />
        <i className="tw v vt" />
        <i className="tw v vb" />

        <svg className="bow" viewBox="0 0 200 120" aria-hidden="true">
          <defs>
            <linearGradient id="satinGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff4d9" />
              <stop offset="35%" stopColor="#e8cb91" />
              <stop offset="65%" stopColor="#b88a4f" />
              <stop offset="100%" stopColor="#f6dfad" />
            </linearGradient>
          </defs>

          <g
            fill="none"
            stroke="url(#satinGold)"
            strokeWidth="9"
            strokeLinecap="round"
          >
            <path d="M100 40 C70 0 20 10 30 40 C38 62 80 52 100 40Z" />
            <path d="M100 40 C130 0 180 10 170 40 C162 62 120 52 100 40Z" />
            <path d="M98 44 C88 70 72 96 60 116" />
            <path d="M102 44 C114 72 128 96 142 114" />
          </g>
          <g
            fill="none"
            stroke="#fff6df"
            strokeWidth="1"
            opacity=".7"
          >
            <path d="M100 40 C70 0 20 10 30 40 C38 62 80 52 100 40Z" />
            <path d="M100 40 C130 0 180 10 170 40 C162 62 120 52 100 40Z" />
          </g>
        </svg>

        {/* Gold embossed seal */}
        <div className="seal-halo" aria-hidden="true" />

        <button
          type="button"
          className={`coin${opened ? '' : ' idle'}`}
          aria-label="Open the Eternal Love wedding invitation"
          onClick={onOpen}
          disabled={opened}
        >
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <use href="#coinArt" />
          </svg>
        </button>

        <div className="hint">
          <span className="hint-ornament">✧</span>
          <span>Touch to view</span>
          <span className="hint-ornament">✧</span>
        </div>
      </div>
    </div>
  );
});

export default Envelope;
