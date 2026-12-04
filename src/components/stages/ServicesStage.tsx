import { services } from '@/data';

export default function ServicesStage({ active }: { active: boolean }) {
  return (
    <div className="mx-auto flex h-full max-w-7xl flex-col justify-center px-5 pb-24 pt-24 sm:px-8">
      <div className={'transition-all duration-700 ' + (active ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0')}>
        <span className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-orange-500">/ What we do</span>
        <h2 className="font-display mt-3 text-4xl font-bold tracking-tight text-[#111110] sm:text-6xl">
          Everything WordPress, <span className="text-stroke">done properly.</span>
        </h2>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <article
            key={s.title}
            className={
              'card-lift group relative overflow-hidden rounded-2xl border-2 border-[#111110] bg-white p-5 hover:shadow-[7px_7px_0_#111110] sm:p-6 ' +
              (active ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0')
            }
            style={{ transitionDelay: active ? (140 + i * 90) + 'ms' : '0ms' }}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="inline-grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl border-2 border-[#111110] bg-[#f4f1ea] text-[#111110] transition-all duration-300 group-hover:rotate-6 group-hover:bg-orange-500 group-hover:text-white">
                <s.Icon className="h-5 w-5" />
              </div>
              <span className="font-mono text-[10px] font-semibold text-black/30">0{i + 1}</span>
            </div>
            <h3 className="font-display mt-4 text-base font-bold text-[#111110] sm:text-lg">{s.title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-black/60 sm:text-sm">{s.desc}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {s.tags.map((t) => (
                <span key={t} className="rounded-full border border-black/15 px-2 py-0.5 text-[10px] font-medium text-black/55">
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}

        <article className="card-lift relative flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-[#111110] bg-orange-500 p-6 text-white hover:shadow-[7px_7px_0_#111110]">
          <div>
            <h3 className="font-display text-xl font-bold sm:text-2xl">Not sure what you need?</h3>
            <p className="mt-3 text-xs leading-relaxed text-white/85 sm:text-sm">
              Book a free 30-minute discovery call. We will audit your site and map the fastest route
              to a WordPress build that earns its keep.
            </p>
          </div>
          <a
            href="#footer"
            className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-[#111110] px-5 py-2.5 text-xs font-semibold text-white transition-transform duration-300 hover:scale-105 sm:text-sm"
          >
            Book a free call
          </a>
        </article>
      </div>
    </div>
  );
}
