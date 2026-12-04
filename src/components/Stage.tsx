import type { ReactNode, RefObject } from 'react';
import { ChevronUp, ChevronDown, Asterisk } from 'lucide-react';

type Props = {
  active: number;
  total: number;
  labels: string[];
  onGo: (i: number) => void;
  containerRef: RefObject<HTMLDivElement>;
  children: ReactNode;
};

export default function Stage({ active, total, labels, onGo, containerRef, children }: Props) {
  return (
    <>
      <div
        ref={containerRef}
        className="relative z-10 h-full"
        style={{ '--pos': 0 } as React.CSSProperties}
      >
        {children}
      </div>

      {/* section dots */}
      <nav className="fixed right-4 top-1/2 z-30 flex -translate-y-1/2 flex-col items-center gap-3 sm:right-7">
        {labels.map((label, i) => (
          <button key={label} onClick={() => onGo(i)} aria-label={'Go to ' + label} className="group relative flex items-center justify-center">
            <span
              className={
                'block rounded-full transition-all duration-500 ' +
                (i === active
                  ? 'h-3.5 w-3.5 bg-orange-500 shadow-[0_0_0_3px_rgba(249,115,22,0.25)]'
                  : 'h-2 w-2 bg-black/25 group-hover:bg-black/60')
              }
            />
            <span className="pointer-events-none absolute right-6 whitespace-nowrap rounded-md border-2 border-[#111110] bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-[#111110] opacity-0 transition-all duration-200 group-hover:opacity-100">
              {label}
            </span>
          </button>
        ))}
      </nav>

      {/* progress + arrows */}
      <div className="fixed bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-4 sm:bottom-7">
        <button
          onClick={() => onGo(active - 1)}
          disabled={active === 0}
          className="grid h-10 w-10 place-items-center rounded-full border-2 border-[#111110] bg-white text-[#111110] transition-all duration-300 hover:bg-[#111110] hover:text-white disabled:opacity-30"
          aria-label="Previous section"
        >
          <ChevronUp className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-2 rounded-full border-2 border-[#111110] bg-white px-4 py-2">
          <Asterisk className="anim-ticker h-4 w-4 text-orange-500" />
          <span className="font-mono text-xs font-semibold tracking-widest text-[#111110]">
            {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>
        <button
          onClick={() => onGo(active + 1)}
          disabled={active === total - 1}
          className="grid h-10 w-10 place-items-center rounded-full border-2 border-[#111110] bg-white text-[#111110] transition-all duration-300 hover:bg-[#111110] hover:text-white disabled:opacity-30"
          aria-label="Next section"
        >
          <ChevronDown className="h-5 w-5" />
        </button>
      </div>
    </>
  );
}
