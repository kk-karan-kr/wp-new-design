import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Gauge, ShieldCheck, Zap, Timer, RefreshCw } from 'lucide-react';
import { openLeadModal } from '@/components/LeadModal';

const rotating = ['converts.', 'loads instantly.', 'ranks higher.', 'stands out.'];

const clientLogos = ['Aurelia', 'Northwind', 'MedCare', 'Peak Travel', 'Vela', 'Pulse'];

function PerformanceGauge({ run }: { run: boolean }) {
  const ref = useRef<SVGCircleElement>(null);
  const [score, setScore] = useState(0);
  const R = 34;
  const C = 2 * Math.PI * R;

  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 1600);
      const eased = 1 - Math.pow(1 - p, 3);
      setScore(Math.round(99 * eased));
      if (ref.current) ref.current.style.strokeDashoffset = String(C * (1 - 0.99 * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, C]);

  return (
    <div className="flex items-center gap-4 rounded-2xl border-2 border-[#111110] bg-white p-4">
      <div className="relative h-[88px] w-[88px] flex-shrink-0">
        <svg viewBox="0 0 88 88" className="h-full w-full -rotate-90">
          <circle cx="44" cy="44" r={R} fill="none" stroke="#11111018" strokeWidth="8" />
          <circle
            ref={ref}
            cx="44"
            cy="44"
            r={R}
            fill="none"
            stroke="#f97316"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C}
          />
        </svg>
        <span className="absolute inset-0 grid place-items-center font-display text-xl font-bold text-[#111110]">{score}</span>
      </div>
      <div>
        <p className="flex items-center gap-1.5 font-display text-sm font-bold text-[#111110]">
          <Gauge className="h-4 w-4 text-orange-500" /> PageSpeed score
        </p>
        <p className="mt-1 text-xs leading-relaxed text-black/55">Average across every site we ship, mobile and desktop.</p>
      </div>
    </div>
  );
}

const promises = [
  { Icon: Zap, title: '2-week launches', desc: 'Most sites go live in fourteen days.' },
  { Icon: Timer, title: '1-day replies', desc: 'A real answer within one business day.' },
  { Icon: RefreshCw, title: '30-day fixes', desc: 'Anything breaks, we fix it free for a month.' },
];

export default function HeroStage({ active }: { active: boolean }) {
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [del, setDel] = useState(false);

  useEffect(() => {
    if (!active) return;
    const word = rotating[idx];
    if (!del && typed === word) {
      const t = setTimeout(() => setDel(true), 1500);
      return () => clearTimeout(t);
    }
    if (del && typed === '') {
      setDel(false);
      setIdx((i) => (i + 1) % rotating.length);
      return;
    }
    const t = setTimeout(
      () => setTyped(del ? word.slice(0, typed.length - 1) : word.slice(0, typed.length + 1)),
      del ? 40 : 80
    );
    return () => clearTimeout(t);
  }, [typed, del, idx, active]);

  const base = 'transition-all duration-700 ';

  return (
    <div className="mx-auto flex h-full max-w-7xl flex-col justify-center px-5 pb-24 pt-24 sm:px-8">
      <div className={base + (active ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0')}>
        <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#111110] bg-white px-4 py-1.5 text-xs font-semibold tracking-wide text-[#111110]">
          <Zap className="h-3.5 w-3.5 text-orange-500" />
          Bespoke WordPress Development
        </span>

        <h1 className="font-display mt-6 text-5xl font-bold leading-[0.98] tracking-tight text-[#111110] sm:text-6xl lg:text-7xl">
          Websites that
          <br />
          <span className="text-orange-500">{typed}</span>
          <span className="anim-blink font-light text-[#111110]/40">|</span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-black/60 sm:text-lg">
          We build WordPress sites the way animation engineers build motion — hand-coded,
          physics-smooth and obsessively optimized. No bloated themes. No shortcuts.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            onClick={openLeadModal}
            className="rounded-full bg-[#111110] px-8 py-4 text-sm font-semibold text-[#f4f1ea] transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-500 hover:shadow-[0_12px_30px_rgba(249,115,22,0.35)]"
          >
            Get a Free Quote
          </button>
          <a href="#work" onClick={(e) => e.preventDefault()} className="group flex items-center gap-2 text-sm font-semibold text-[#111110]">
            <span className="link-underline">See what we build</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      {/* proof band: live gauge, promises, clients */}
      <div className="mt-10 grid items-stretch gap-4 lg:grid-cols-[auto_1fr]">
        <div className={base + (active ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0')} style={{ transitionDelay: active ? '150ms' : '0ms' }}>
          <PerformanceGauge run={active} />
        </div>

        <div className="flex flex-col gap-4">
          <div className="grid gap-3 sm:grid-cols-3">
            {promises.map((p, i) => (
              <div
                key={p.title}
                className={base + 'flex items-start gap-3 rounded-2xl border-2 border-[#111110] bg-white p-4 hover:shadow-[6px_6px_0_#111110] ' + (active ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0')}
                style={{ transitionDelay: active ? (220 + i * 90) + 'ms' : '0ms' }}
              >
                <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg border-2 border-[#111110] bg-orange-500 text-white">
                  <p.Icon className="h-4 w-4" />
                </span>
                <span>
                  <span className="block font-display text-sm font-bold text-[#111110]">{p.title}</span>
                  <span className="mt-0.5 block text-xs leading-snug text-black/55">{p.desc}</span>
                </span>
              </div>
            ))}
          </div>

          <div
            className={base + 'flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border-2 border-[#111110] bg-[#111110] px-5 py-3.5 ' + (active ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0')}
            style={{ transitionDelay: active ? '500ms' : '0ms' }}
          >
            <span className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-orange-400">
              <ShieldCheck className="h-3.5 w-3.5" /> Trusted by
            </span>
            {clientLogos.map((c) => (
              <span key={c} className="font-display text-sm font-bold tracking-wide text-white/70 transition-colors hover:text-white">
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
