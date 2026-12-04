import { useEffect, useRef, useState } from 'react';

/* Physics-style bouncing ball inside a bordered stage */
export function BouncingBallDemo() {
  return (
    <div className="relative flex h-40 items-end overflow-hidden rounded-xl border-2 border-[#111110] bg-white">
      <div className="absolute bottom-0 left-0 h-3 w-full border-t-2 border-[#111110] bg-[#f4f1ea]" />
      <div className="anim-ball relative mx-auto mb-1 h-9 w-9 rounded-full bg-orange-500" />
      <div className="absolute right-3 top-3 rounded-md bg-[#111110] px-2 py-1 font-mono text-[10px] text-[#f4f1ea]">
        ease: cubic-bezier
      </div>
    </div>
  );
}

/* Row of squares flipping in sequence like a staggered timeline */
export function StaggerDemo() {
  return (
    <div className="relative flex h-40 flex-col justify-center gap-4 overflow-hidden rounded-xl border-2 border-[#111110] bg-white px-6">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="flex items-center gap-3">
          <div
            className="anim-float h-4 w-4 rounded-sm bg-[#111110]"
            style={{ animationDelay: (i * 0.25) + 's', animationDuration: '2.2s' }}
          />
          <div
            className="anim-float h-2 flex-1 rounded-full bg-[#111110]/15"
            style={{ animationDelay: (i * 0.25 + 0.1) + 's', animationDuration: '2.2s' }}
          />
        </div>
      ))}
      <div className="absolute right-3 top-3 rounded-md bg-[#111110] px-2 py-1 font-mono text-[10px] text-[#f4f1ea]">
        delay: stagger(40)
      </div>
    </div>
  );
}

/* Pulsing dot matrix wave */
export function DotWaveDemo() {
  return (
    <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-xl border-2 border-[#111110] bg-white">
      <div className="grid grid-cols-8 gap-2.5">
        {[...Array(32)].map((_, i) => (
          <span
            key={i}
            className="dot-grid h-2.5 w-2.5 rounded-full bg-orange-500"
            style={{ animationDelay: ((i % 8) * 0.12 + Math.floor(i / 8) * 0.18) + 's' }}
          />
        ))}
      </div>
      <div className="absolute right-3 top-3 rounded-md bg-[#111110] px-2 py-1 font-mono text-[10px] text-[#f4f1ea]">
        grid stagger
      </div>
    </div>
  );
}

/* Radar-style sweeping circle */
export function RadarDemo() {
  return (
    <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-xl border-2 border-[#111110] bg-white">
      <div className="relative grid h-24 w-24 place-items-center">
        <span className="anim-spin-slow absolute inset-0 rounded-full border-2 border-dashed border-[#111110]/30" />
        <span className="anim-pulse-soft absolute inset-3 rounded-full border-2 border-orange-500/60" />
        <span className="h-4 w-4 rounded-full bg-[#111110]" />
      </div>
      <div className="absolute right-3 top-3 rounded-md bg-[#111110] px-2 py-1 font-mono text-[10px] text-[#f4f1ea]">
        loop: true
      </div>
    </div>
  );
}

/* Interactive ball that follows the pointer with a spring feel */
export function DraggableDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const [label, setLabel] = useState('drag me');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const tick = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.12;
      pos.current.y += (target.current.y - pos.current.y) * 0.12;
      el.style.transform = 'translate(' + pos.current.x + 'px, ' + pos.current.y + 'px)';
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const host = el.parentElement;
      if (!host) return;
      const hr = host.getBoundingClientRect();
      const nx = Math.max(hr.left + 40, Math.min(e.clientX, hr.right - 40));
      const ny = Math.max(hr.top + 40, Math.min(e.clientY, hr.bottom - 40));
      target.current = { x: nx - (r.left + r.width / 2) , y: ny - (r.top + r.height / 2) };
    };
    const onLeave = () => { target.current = { x: 0, y: 0 }; setLabel('release: spring back'); };

    const host = el.parentElement;

    window.addEventListener('pointermove', onMove);
    host?.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      host?.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-xl border-2 border-[#111110] bg-white">
      <div
        ref={ref}
        className="z-10 grid h-14 w-14 cursor-grab place-items-center rounded-full bg-[#111110] font-mono text-[9px] text-[#f4f1ea] active:cursor-grabbing"
        onPointerDown={() => setLabel('dragging...')}
      >
        {label}
      </div>
      <div className="absolute right-3 top-3 rounded-md bg-orange-500 px-2 py-1 font-mono text-[10px] text-white">
        draggable + spring
      </div>
    </div>
  );
}

/* Tiny terminal that types and restarts */
const terminalLines = ['$ wp speed-check', 'LCP 0.7s   CLS 0.00', 'score: 100 / 100'];

export function TypingDemo() {
  const [text, setText] = useState('');

  useEffect(() => {
    let i = 0;
    let mounted = true;
    const full = terminalLines.join('\n');
    const t = setInterval(() => {
      if (!mounted) return;
      i += 1;
      setText(full.slice(0, i));
      if (i >= full.length) {
        clearInterval(t);
        setTimeout(() => { if (mounted) { i = 0; setText(''); } }, 3500);
      }
    }, 45);
    return () => { mounted = false; clearInterval(t); };
  }, []);

  return (
    <div className="relative flex h-40 flex-col overflow-hidden rounded-xl border-2 border-[#111110] bg-[#111110] px-5 py-4">
      <div className="flex gap-1.5 pb-3">
        <span className="h-2.5 w-2.5 rounded-full bg-orange-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#f4f1ea]/40" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#f4f1ea]/40" />
      </div>
      <pre className="whitespace-pre-wrap font-mono text-[11px] leading-5 text-emerald-300">
        {text}
        <span className="anim-blink text-[#f4f1ea]">▌</span>
      </pre>
    </div>
  );
}
