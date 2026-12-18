import { useEffect, useRef, useState } from 'react';
import { GUESTS, WELCOME_TEXT } from '../config';

const key = (s) => s.toLowerCase().replace(/[^a-z]/g, '');

// Find a guest by the name typed: the whole input first, then its first word.
export function findGuest(raw) {
  const tries = [key(raw), key(raw.trim().split(/\s+/)[0] || '')].filter(Boolean);
  for (const k of tries) {
    for (const team of ['bride', 'groom']) {
      for (const g of GUESTS[team]) {
        if (key(g.name) === k) return { name: g.name, fullName: g.name, team, role: g.role || '' };
        // came in by a nickname: the letter uses it, the reveal shows the real name
        const nick = (g.aka || []).find((n) => key(n) === k);
        if (nick) {
          // two guests can share a nickname (Nike); then we can't tell whose real name to show
          const sharers = [...GUESTS.bride, ...GUESTS.groom].filter((o) => (o.aka || []).some((n) => key(n) === k));
          return { name: nick, fullName: sharers.length === 1 ? g.name : nick, team, role: g.role || '' };
        }
      }
    }
  }
  return null;
}

const replay = (el, cls) => {
  if (!el) return;
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
};

// One question: the guest's name. It decides which letter they get.
export default function Welcome({ inputRef, onSubmit }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [found, setFound] = useState(false);
  const nameBox = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => inputRef?.current?.focus({ preventScroll: true }), 450);
    return () => clearTimeout(t);
  }, [inputRef]);

  const submit = (e) => {
    e.preventDefault();
    if (found) return;

    if (!name.trim()) {
      setError(WELCOME_TEXT.noName);
      replay(nameBox.current, 'shake');
      return;
    }

    const guest = findGuest(name);
    if (!guest) {
      setError(WELCOME_TEXT.notFound);
      replay(nameBox.current, 'shake');
      return;
    }

    setError('');
    setFound(true);
    // a short glow on the name box before the reveal starts
    setTimeout(() => onSubmit(guest), 600);
  };

  return (
    <div className="ask wizard">
      <form className="step step-name" autoComplete="off" noValidate onSubmit={submit}>
        <p className="welcome-eyebrow">{WELCOME_TEXT.eyebrow}</p>
        <h1 className="hello">{WELCOME_TEXT.hello}</h1>
        <p className="lede">{WELCOME_TEXT.lede}</p>

        <div className={`namebox${found ? ' found' : ''}`} ref={nameBox}>
          <label htmlFor="fname">{WELCOME_TEXT.nameLabel}</label>
          <input
            ref={inputRef}
            type="text"
            id="fname"
            maxLength={30}
            placeholder={WELCOME_TEXT.namePlaceholder}
            value={name}
            readOnly={found}
            onChange={(e) => {
              setName(e.target.value);
              setError('');
            }}
          />
        </div>

        <p className="err" aria-live="polite">{error}</p>

        <button className="btn go" type="submit" disabled={found}>
          <span>{WELCOME_TEXT.next}</span>
          <span aria-hidden="true">→</span>
        </button>
      </form>
    </div>
  );
}
