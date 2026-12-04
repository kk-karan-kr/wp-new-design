import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects, projectFilters } from '@/data';

export default function WorkStage({ active }: { active: boolean }) {
  const [filter, setFilter] = useState('All');
  const shown = useMemo(() => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)), [filter]);

  return (
    <div className="flex h-full flex-col justify-center pb-24 pt-24">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className={'flex flex-col gap-5 transition-all duration-700 md:flex-row md:items-end md:justify-between ' + (active ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0')}>
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-orange-500">/ Selected work</span>
            <h2 className="font-display mt-3 text-4xl font-bold tracking-tight text-[#111110] sm:text-6xl">Proof, not promises.</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {projectFilters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={
                  'rounded-full border-2 px-3.5 py-1.5 text-xs font-semibold transition-all duration-300 ' +
                  (filter === f
                    ? 'border-[#111110] bg-[#111110] text-[#f4f1ea]'
                    : 'border-black/15 bg-white text-black/60 hover:border-[#111110] hover:text-[#111110]')
                }
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 w-full max-w-7xl px-5 sm:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((p, i) => (
            <article
              key={p.title + filter}
              className={
                'group relative overflow-hidden rounded-2xl border-2 border-[#111110] bg-white transition-all duration-500 hover:shadow-[7px_7px_0_#111110] ' +
                (active ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0')
              }
              style={{ transitionDelay: active ? (140 + i * 70) + 'ms' : '0ms' }}
            >
              <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-[#111110]">
                <img
                  src={p.url}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <span className="absolute left-3 top-3 rounded-full border-2 border-[#111110] bg-white px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-widest text-[#111110]">
                  {p.category}
                </span>
                <span className="absolute right-3 top-3 grid h-9 w-9 scale-50 place-items-center rounded-full bg-orange-500 text-white opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <h3 className="font-display text-sm font-bold text-[#111110]">{p.title}</h3>
                <span className="text-[11px] font-semibold text-orange-600">{p.metric}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
