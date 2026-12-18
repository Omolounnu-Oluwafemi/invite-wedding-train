import { useCallback, useEffect, useRef, useState } from 'react';

// Background music. Browsers only allow sound after a tap, so start()
// is called from the medallion's click handler.
export function useMusic(src, volume = 0.75) {
  const audio = useRef(null);
  const fadeTimer = useRef(0);
  const wanted = useRef(false); // the guest has music on, even if paused while away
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

  const play = useCallback((fadeMs) => {
    const a = audio.current;
    if (!a || !a.paused) return;
    clearInterval(fadeTimer.current);
    a.volume = 0;
    a.play()
      .then(() => {
        setReady(true);
        fadeTo(volume, fadeMs);
      })
      .catch(() => {}); // blocked or missing file: the page still works
  }, [fadeTo, volume]);

  const start = useCallback(() => {
    wanted.current = true;
    setMuted(false);
    play(2500);
  }, [play]);

  const toggle = useCallback(() => {
    wanted.current = !wanted.current;
    setMuted(!wanted.current);
    if (wanted.current) play(800);
    else audio.current?.pause();
  }, [play]);

  // Only play while the guest is on the page: pause when they switch tab or
  // app, lock the phone or close the page, and carry on when they come back.
  useEffect(() => {
    const leave = () => audio.current?.pause();
    const back = () => {
      if (wanted.current && !document.hidden) play(800);
    };
    const onVisibility = () => {
      if (document.hidden) leave();
      else if (document.hasFocus()) back();
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', leave);
    window.addEventListener('blur', leave);
    window.addEventListener('focus', back);
    window.addEventListener('pageshow', back);
    // some phones only allow sound again after a touch
    window.addEventListener('click', back);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', leave);
      window.removeEventListener('blur', leave);
      window.removeEventListener('focus', back);
      window.removeEventListener('pageshow', back);
      window.removeEventListener('click', back);
    };
  }, [play]);

  return { start, toggle, ready, muted };
}
