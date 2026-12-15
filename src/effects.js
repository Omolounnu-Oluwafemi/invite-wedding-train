// Visual effects that live outside React's tree: butterflies, sparkles,
// the light burst and falling petals. They add short-lived elements to
// <body> and clean themselves up.

export const reducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const WING = '<svg viewBox="0 0 60 40" aria-hidden="true"><use href="#wingL"/></svg>';
const BODY =
  '<svg viewBox="0 0 10 60" aria-hidden="true">' +
  '<path d="M4.6 16 C3 9 1.5 4 .6 .5 M5.4 16 C7 9 8.5 4 9.4 .5" stroke="#1d1208" stroke-width=".5" fill="none"/>' +
  '<circle cx=".7" cy=".7" r=".7" fill="#1d1208"/><circle cx="9.3" cy=".7" r=".7" fill="#1d1208"/>' +
  '<circle cx="5" cy="17" r="1.6" fill="#1d1208"/><ellipse cx="5" cy="23.5" rx="1.9" ry="4.6" fill="#24160a"/>' +
  '<ellipse cx="5" cy="38" rx="1.25" ry="10.5" fill="#2a1a0c"/></svg>';

// ── Butterflies ──────────────────────────────────────────────
// mode 'burst': flies up and out, then fades.
// mode 'stay' : wanders around the screen for a while, then leaves.
const flock = [];
let raf = 0;
let last = 0;

export function makeButterfly(x, y, mode) {
  const el = document.createElement('span');
  el.className = 'bf';
  const size = mode === 'burst' ? 54 + Math.random() * 40 : 64 + Math.random() * 26;
  el.style.setProperty('--sz', `${size}px`);
  el.style.setProperty('--f', `${(0.18 + Math.random() * 0.14).toFixed(3)}s`);
  el.innerHTML = `<span class="tilt"><i class="w l">${WING}</i><i class="w r">${WING}</i><span class="bd">${BODY}</span></span>`;
  document.body.appendChild(el);

  const now = performance.now();
  flock.push({
    el, x, y, mode, born: now,
    vx: (Math.random() - 0.5) * 5,
    vy: -(2.5 + Math.random() * 4),
    wa: Math.random() * 6.28,
    h: 0,
    life: mode === 'burst' ? 2600 + Math.random() * 1800 : 6500 + Math.random() * 3500,
    tx: x, ty: y, next: 0,
    ph: Math.random() * 6.28,
  });
  if (!raf) {
    last = now;
    raf = requestAnimationFrame(step);
  }
}

function step(now) {
  const dt = Math.min(3, (now - last) / 16.67);
  last = now;
  const W = window.innerWidth;
  const H = window.innerHeight;

  for (let i = flock.length - 1; i >= 0; i--) {
    const b = flock[i];
    const age = now - b.born;

    b.wa += (Math.random() - 0.5) * 0.6 * dt;
    let ax = Math.cos(b.wa) * 0.22;
    let ay = Math.sin(b.wa) * 0.22;

    if (b.mode === 'burst') {
      ay -= 0.1;
    } else {
      if (age > b.life) {
        b.tx = b.x + (b.x < W / 2 ? -200 : 200);
        b.ty = -200;
      } else if (now > b.next) {
        b.tx = W * (0.1 + Math.random() * 0.8);
        b.ty = H * (0.08 + Math.random() * 0.75);
        b.next = now + 1400 + Math.random() * 1800;
      }
      ax += (b.tx - b.x) * 0.0016;
      ay += (b.ty - b.y) * 0.0016;
    }

    b.vx = (b.vx + ax * dt) * Math.pow(0.965, dt);
    b.vy = (b.vy + ay * dt) * Math.pow(0.965, dt);
    const speed = Math.hypot(b.vx, b.vy);
    const max = b.mode === 'burst' ? 5.5 : 2.6;
    if (speed > max) {
      b.vx *= max / speed;
      b.vy *= max / speed;
    }
    b.x += b.vx * dt;
    b.y += b.vy * dt;

    const bob = Math.sin(age / 70 + b.ph) * 3;
    const tilt = Math.max(-28, Math.min(28, b.vx * 7));
    b.h += (tilt - b.h) * 0.06 * dt;

    const grow = b.mode === 'burst' ? Math.min(1, 0.25 + age / 500) : Math.min(1, age / 400);
    let opacity = Math.min(1, age / 250);
    if (b.mode === 'burst' && age > b.life - 600) opacity = Math.max(0, (b.life - age) / 600);

    b.el.style.opacity = opacity;
    b.el.style.transform = `translate(${b.x}px,${b.y + bob}px) translate(-50%,-50%) rotate(${b.h.toFixed(1)}deg) scale(${grow.toFixed(3)})`;

    const gone =
      (b.mode === 'burst' && age > b.life) ||
      b.y < -150 || b.x < -150 || b.x > W + 150 ||
      age > b.life + 6000;
    if (gone) {
      b.el.remove();
      flock.splice(i, 1);
    }
  }
  raf = flock.length ? requestAnimationFrame(step) : 0;
}

export function clearButterflies() {
  flock.splice(0).forEach((b) => b.el.remove());
  if (raf) cancelAnimationFrame(raf);
  raf = 0;
}

// Butterflies + sparkles bursting from a point (the envelope's mouth).
export function flutter(rect, count = 18) {
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height * 0.45;

  for (let i = 0; i < count; i++) {
    setTimeout(() => makeButterfly(cx + (Math.random() - 0.5) * 40, cy + (Math.random() - 0.5) * 30, 'burst'), i * 70);
  }
  for (let i = 0; i < 4; i++) {
    setTimeout(() => makeButterfly(cx + (Math.random() - 0.5) * 60, cy, 'stay'), 300 + i * 200);
  }
  for (let i = 0; i < 26; i++) {
    const s = document.createElement('span');
    s.className = 'spark';
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 3;
    const dist = 80 + Math.random() * 260;
    s.style.left = `${cx}px`;
    s.style.top = `${cy}px`;
    s.style.setProperty('--x', `${Math.cos(angle) * dist}px`);
    s.style.setProperty('--y', `${Math.sin(angle) * dist}px`);
    s.style.setProperty('--w', '0px');
    s.style.setProperty('--s', '1');
    s.style.setProperty('--r', '0deg');
    s.style.setProperty('--d', `${1.2 + Math.random() * 1.2}s`);
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 3000);
  }
}

// A few wandering butterflies rising from the bottom of the screen.
export function welcomeButterflies(count = 3) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => makeButterfly(Math.random() * window.innerWidth, window.innerHeight + 30, 'stay'), i * 400);
  }
}

// ── Light burst ──────────────────────────────────────────────
export function glowBurst(rect) {
  const g = document.createElement('span');
  g.className = 'glow';
  g.style.left = `${rect.left + rect.width / 2}px`;
  g.style.top = `${rect.top + rect.height * 0.35}px`;
  document.body.appendChild(g);
  setTimeout(() => g.remove(), 1800);
}

// ── Falling petals ───────────────────────────────────────────
export function petals(count, bride) {
  const tones = bride ? ['#f2b8b5', '#d9727c', '#fde3df'] : ['#e9c9a0', '#c98a55', '#f4e3c8'];
  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.className = 'petal';
    p.style.left = `${Math.random() * 100}vw`;
    p.style.background = tones[i % 3];
    p.style.setProperty('--dx', `${Math.random() * 160 - 80}px`);
    p.style.setProperty('--r', `${Math.random() * 720 - 360}deg`);
    p.style.animationDuration = `${4 + Math.random() * 4}s`;
    p.style.animationDelay = `${Math.random() * 1.5}s`;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 10000);
  }
}
