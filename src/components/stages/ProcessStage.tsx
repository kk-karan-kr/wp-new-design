import { steps } from '@/data';

export default function ProcessStage({ active }: { active: boolean }) {
  return (
    <div className="mx-auto flex h-full max-w-6xl flex-col justify-center px-5 pb-24 pt-24 sm:px-8">
      <div className={'transition-all duration-700 ' + (active ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0')}>
        <span className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-orange-500">/ How we work</span>
        <h2 className="font-display mt-3 text-4xl font-bold tracking-tight text-[#111110] sm:text-6xl">
          From brief to launch, <span className="text-orange-500">in four moves.</span>
        </h2>
      </div>

      <div className="relative mt-10">
        <div className="absolute left-6 top-4 hidden h-0.5 w-[calc(100%-3rem)] bg-black/10 sm:block" />
        <div
          className="absolute left-6 top-4 hidden h-0.5 bg-orange-500 transition-[width] duration-1000 ease-out sm:block"
          style={{ width: active ? 'calc(100% - 3rem)' : '0%' }}
        />

        <div className="grid gap-4 sm:grid-cols-4">
          {steps.map((s, i) => (
            <div
              key={s.n}
              className={'relative ' + (active ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0') + ' transition-all duration-700'}
              style={{ transitionDelay: active ? (200 + i * 130) + 'ms' : '0ms' }}
            >
              <div className="relative z-10 grid h-12 w-12 place-items-center rounded-full border-2 border-[#111110] bg-orange-500 text-white shadow-[3px_3px_0_#111110]">
                <s.Icon className="h-5 w-5" />
              </div>
              <div className="mt-4 rounded-2xl border-2 border-[#111110] bg-white p-5 transition-all duration-300 hover:shadow-[6px_6px_0_#111110]">
                <span className="font-display text-3xl font-bold text-black/10">{s.n}</span>
                <h3 className="font-display text-lg font-bold text-[#111110]">{s.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-black/60 sm:text-sm">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
