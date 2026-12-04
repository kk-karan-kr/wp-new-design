import { useEffect, useState } from 'react';
import { ArrowRight, Gauge, ShieldCheck, Zap } from 'lucide-react';
import { openLeadModal } from '@/components/LeadModal';
import { BouncingBallDemo, StaggerDemo, DotWaveDemo, RadarDemo, DraggableDemo, TypingDemo } from '@/components/Demos';

const rotating = ['converts.', 'loads instantly.', 'ranks higher.', 'stands out.'];
const demoBits = [<BouncingBallDemo key="b" />, <StaggerDemo key="s" />, <DotWaveDemo key="d" />, <RadarDemo key="r" />, <DraggableDemo key="g" />, <TypingDemo key="t" />];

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

  return (
    <div className="mx-auto flex h-full max-w-7xl flex-col justify-center px-5 pb-24 pt-24 sm:px-8">
      <div className={'transition-all duration-700 ' + (active ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0')}>
        <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#111110] bg-white px-4 py-1.5 text-xs font-semibold tracking-wide text-[#111110]">
          <Zap className="h-3.5 w-3.5 text-orange-500" />
          Bespoke WordPress Development
        </span>

        <h1 className="font-display mt-6 text-5xl font-bold leading-[0.98] tracking-tight text-[#111110] sm:text-7xl lg:text-8xl">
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
          <a
            href="#work"
            onClick={(e) => e.preventDefault()}
            className="group flex items-center gap-2 text-sm font-semibold text-[#111110]"
          >
            <span className="link-underline">See what we build</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2 text-xs font-medium text-black/50">
          <span className="flex items-center gap-2"><Gauge className="h-4 w-4 text-orange-500" /> 90+ PageSpeed</span>
          <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-orange-500" /> Hardened security</span>
          <span className="flex items-center gap-2"><Zap className="h-4 w-4 text-orange-500" /> 2-week launches</span>
        </div>
      </div>

      <div className="mt-10 hidden gap-4 xl:grid xl:grid-cols-6">
        {demoBits.map((d, i) => (
          <div
            key={i}
            className={'transition-all duration-700 ' + (active ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0')}
            style={{ transitionDelay: active ? (120 + i * 90) + 'ms' : '0ms' }}
          >
            {d}
          </div>
        ))}
      </div>
    </div>
  );
}
