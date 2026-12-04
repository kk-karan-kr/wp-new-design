import { useEffect, useRef, useState, useCallback } from 'react';

const WHEEL_FACTOR = 0.0021;
const SNAP_DELAY = 150;
const EASE = 8.5;

export function useStageEngine(total: number) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const state = useRef({ pos: 0, target: 0, lastInput: 0, active: 0 });
  const touch = useRef<{ y: number; target: number } | null>(null);

  const goTo = useCallback(
    (index: number) => {
      state.current.target = Math.max(0, Math.min(total - 1, index));
      state.current.lastInput = performance.now();
    },
    [total]
  );

  useEffect(() => {
    let raf = 0;
    let last = performance.now();

    const frame = (now: number) => {
      const s = state.current;
      const dt = Math.min(48, now - last);
      last = now;

      // gently magnetize toward the nearest section once input stops
      if (now - s.lastInput > SNAP_DELAY) {
        s.target += (Math.round(s.target) - s.target) * Math.min(1, (dt * 8) / 1000);
      }

      s.pos += (s.target - s.pos) * (1 - Math.exp((-EASE * dt) / 1000));
      if (Math.abs(s.target - s.pos) < 0.0004) s.pos = s.target;

      if (containerRef.current) {
        containerRef.current.style.setProperty('--pos', s.pos.toFixed(4));
      }

      const nearest = Math.round(s.pos);
      if (nearest !== s.active) {
        s.active = nearest;
        setActive(nearest);
        window.dispatchEvent(new Event('stage:change'));
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const markInput = () => { state.current.lastInput = performance.now(); };

    const blocked = () => document.body.style.overflow === 'hidden';

    const onWheel = (e: WheelEvent) => {
      if (blocked() || Math.abs(e.deltaY) < 4) return;
      markInput();
      const step = e.deltaMode === 1 ? e.deltaY * 24 : e.deltaY;
      const s = state.current;
      s.target = Math.max(0, Math.min(total - 1, s.target + step * WHEEL_FACTOR));
    };

    const onKey = (e: KeyboardEvent) => {
      if (blocked()) return;
      const s = state.current;
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); goTo(Math.round(s.target) + 1); }
      else if (e.key === 'ArrowUp' || e.key === 'PageUp') { e.preventDefault(); goTo(Math.round(s.target) - 1); }
      else if (e.key === 'Home') goTo(0);
      else if (e.key === 'End') goTo(total - 1);
    };

    const onTouchStart = (e: TouchEvent) => {
      if (blocked()) return;
      touch.current = { y: e.touches[0].clientY, target: state.current.target };
    };

    const onTouchMove = (e: TouchEvent) => {
      if (blocked() || !touch.current) return;
      const dy = touch.current.y - e.touches[0].clientY;
      markInput();
      const s = state.current;
      s.target = Math.max(0, Math.min(total - 1, touch.current.target + (dy / window.innerHeight) * 1.6));
    };

    const onTouchEnd = () => { touch.current = null; };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('keydown', onKey);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [goTo, total]);

  return { containerRef, active, goTo };
}
