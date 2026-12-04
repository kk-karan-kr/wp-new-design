import { Check } from 'lucide-react';
import { openLeadModal } from '@/components/LeadModal';
import { plans } from '@/data';

export default function PricingStage({ active }: { active: boolean }) {
  return (
    <div className="mx-auto flex h-full max-w-7xl flex-col justify-center px-5 pb-24 pt-24 sm:px-8">
      <div className={'text-center transition-all duration-700 ' + (active ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0')}>
        <span className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-orange-500">/ Pricing</span>
        <h2 className="font-display mt-3 text-4xl font-bold tracking-tight text-[#111110] sm:text-6xl">
          Clear scope. No surprises.
        </h2>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {plans.map((p, i) => (
          <div
            key={p.name}
            className={
              'relative rounded-2xl border-2 border-[#111110] p-7 transition-all duration-700 ' +
              (p.highlight
                ? 'bg-[#111110] text-[#f4f1ea] lg:-translate-y-3 lg:shadow-[9px_9px_0_#f97316]'
                : 'bg-white hover:shadow-[8px_8px_0_#111110]') +
              ' ' +
              (active ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0')
            }
            style={{ transitionDelay: active ? (160 + i * 120) + 'ms' : '0ms' }}
          >
            {p.highlight && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-orange-500 px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                Most Popular
              </span>
            )}
            <h3 className={'font-display text-lg font-bold ' + (p.highlight ? 'text-white' : 'text-[#111110]')}>{p.name}</h3>
            <p className={'mt-2 min-h-[40px] text-sm ' + (p.highlight ? 'text-white/70' : 'text-black/55')}>{p.tagline}</p>
            <div className="mt-5 flex items-baseline gap-2">
              <span className={'font-display text-4xl font-bold ' + (p.highlight ? 'text-white' : 'text-[#111110]')}>
                {'$'}{p.price.toLocaleString()}
              </span>
              <span className={'text-sm ' + (p.highlight ? 'text-white/50' : 'text-black/45')}>{p.period}</span>
            </div>
            <ul className="mt-6 space-y-2.5">
              {p.features.map((f) => (
                <li key={f} className={'flex items-start gap-3 text-sm ' + (p.highlight ? 'text-white/85' : 'text-black/75')}>
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-orange-500" />
                  {f}
                </li>
              ))}
            </ul>
            <button
              onClick={openLeadModal}
              className={
                'mt-7 w-full rounded-full border-2 py-3 text-sm font-semibold transition-all duration-300 ' +
                (p.highlight
                  ? 'border-orange-500 bg-orange-500 text-white hover:bg-transparent hover:text-orange-400'
                  : 'border-[#111110] bg-[#111110] text-[#f4f1ea] hover:bg-transparent hover:text-[#111110]')
              }
            >
              {p.name === 'Care Plan' ? 'Get protected' : 'Start with ' + p.name}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
