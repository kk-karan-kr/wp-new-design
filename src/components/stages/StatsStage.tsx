import { useEffect, useState } from 'react';
import { stats } from '@/data';

function Counter({ target, suffix, run }: { target: number; suffix: string; run: boolean }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 1600);
      setVal(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, target]);

  return (
    <span className="block overflow-hidden whitespace-nowrap font-display text-5xl font-bold tracking-tight text-[#111110] sm:text-6xl lg:text-7xl xl:text-8xl">
      {val}
      <span className="text-orange-500">{suffix}</span>
    </span>
  );
}

export default function StatsStage({ active }: { active: boolean }) {
  return (
    <div className="mx-auto flex h-full max-w-7xl flex-col justify-center px-5 pb-24 pt-24 sm:px-8">
      <div className={'transition-all duration-700 ' + (active ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0')}>
        <span className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-orange-500">/ Numbers</span>
        <h2 className="font-display mt-3 max-w-3xl text-4xl font-bold tracking-tight text-[#111110] sm:text-6xl">
          A decade of builds, <span className="text-stroke">measured.</span>
        </h2>
      </div>

      <div className="mt-12 grid gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4 lg:gap-6 xl:gap-10">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={
              'border-l-4 border-orange-500 pl-5 transition-all duration-700 ' +
              (active ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0')
            }
            style={{ transitionDelay: active ? (180 + i * 120) + 'ms' : '0ms' }}
          >
            <Counter target={s.value} suffix={s.suffix} run={active} />
            <p className="mt-2 text-sm font-medium text-black/55">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
