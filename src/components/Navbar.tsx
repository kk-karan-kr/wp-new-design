import { useState } from 'react';
import { Hexagon, ArrowUpRight, Menu, X } from 'lucide-react';
import { openLeadModal } from './LeadModal';

type Props = { active: number; onGo: (i: number) => void };

const links = [
  { label: 'Services', index: 1 },
  { label: 'Process', index: 2 },
  { label: 'Work', index: 3 },
  { label: 'Pricing', index: 4 },
];

export default function Navbar({ active, onGo }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <button onClick={() => onGo(0)} className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#111110] text-[#f4f1ea]">
            <Hexagon className="h-5 w-5" strokeWidth={2.2} />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-[#111110]">
            DI<span className="text-orange-500">-</span>Infotech
          </span>
          <span className="ml-1 hidden rounded-full border border-black/15 bg-white/70 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-black/60 backdrop-blur sm:block">
            WordPress Studio
          </span>
        </button>

        <nav className="hidden items-center gap-7 rounded-full border-2 border-[#111110] bg-white/80 py-1.5 pl-6 pr-1.5 backdrop-blur md:flex">
          {links.map((l) => (
            <button
              key={l.label}
              onClick={() => onGo(l.index)}
              className={
                'text-sm font-semibold transition-colors ' +
                (active === l.index ? 'text-orange-500' : 'text-black/60 hover:text-black')
              }
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={openLeadModal}
            className="group flex items-center gap-1.5 rounded-full bg-[#111110] px-5 py-2.5 text-sm font-semibold text-[#f4f1ea] transition-all duration-300 hover:bg-orange-500 hover:text-white"
          >
            Start a Project
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </nav>

        <button
          className="grid h-10 w-10 place-items-center rounded-lg border-2 border-[#111110] bg-white text-black md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav className="mt-3 mx-5 rounded-2xl border-2 border-[#111110] bg-white px-5 py-4 md:hidden">
          {links.map((l) => (
            <button key={l.label} onClick={() => { setOpen(false); onGo(l.index); }} className="block w-full py-3 text-left text-sm font-semibold text-black/80">
              {l.label}
            </button>
          ))}
          <button
            onClick={() => { setOpen(false); openLeadModal(); }}
            className="mt-2 w-full rounded-full bg-[#111110] px-5 py-3 text-sm font-semibold text-[#f4f1ea]"
          >
            Start a Project
          </button>
        </nav>
      )}
    </header>
  );
}
