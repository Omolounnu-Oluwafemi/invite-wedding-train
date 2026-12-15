import { useCallback, useEffect, useRef, useState } from 'react';

// Background music. Browsers only allow sound after a tap, so start()
// is called from the medallion's click handler.
export function useMusic(src, volume = 0.75) {
  const audio = useRef(null);
  const fadeTimer = useRef(0);
  const [ready, setReady] = useState(false); // true once it has started playing
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const a = new Audio(src);
    a.loop = true;
    a.preload = 'auto';
    audio.current = a;
    return () => {
      clearInterval(fadeTimer.current);
      a.pause();
    };
  }, [src]);

  const fadeTo = useCallback((target, ms) => {
    const a = audio.current;
    if (!a) return;
    clearInterval(fadeTimer.current);
    const from = a.volume;
    const t0 = performance.now();
    fadeTimer.current = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / ms);
      a.volume = from + (target - from) * k;
      if (k === 1) clearInterval(fadeTimer.current);
    }, 40);
  }, []);

  const start = useCallback(() => {
    const a = audio.current;
    if (!a || !a.paused) return;
    a.volume = 0;
    a.play()
      .then(() => {
        fadeTo(volume, 2500);
        setReady(true);
        setMuted(false);
      })
      .catch(() => {}); // blocked or missing file: the page still works
  }, [fadeTo, volume]);

  const toggle = useCallback(() => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) {
      a.play().catch(() => {});
      fadeTo(volume, 800);
      setMuted(false);
    } else {
      a.pause();
      setMuted(true);
    }
  }, [fadeTo, volume]);

  return { start, toggle, ready, muted };
}
