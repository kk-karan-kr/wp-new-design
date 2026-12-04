import { ArrowUpRight, Mail, Phone, MapPin, Asterisk } from 'lucide-react';
import { Hexagon } from 'lucide-react';
import { openLeadModal } from '@/components/LeadModal';

export default function ContactStage({ active }: { active: boolean }) {
  return (
    <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-center px-5 pb-24 pt-24 sm:px-8">
      <Asterisk className="anim-ticker pointer-events-none absolute -left-8 top-16 h-40 w-40 text-orange-500/10" strokeWidth={1.5} />
      <Asterisk className="anim-ticker pointer-events-none absolute -bottom-6 right-8 h-52 w-52 text-orange-500/10" strokeWidth={1.5} />

      <div className={'relative rounded-3xl border-2 border-[#111110] bg-white p-8 text-center shadow-[10px_10px_0_#111110] transition-all duration-700 sm:p-14 ' + (active ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0')}>
        <div className="mx-auto flex items-center justify-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-orange-500 text-white">
            <Hexagon className="h-5 w-5" strokeWidth={2.2} />
          </span>
          <span className="font-display text-lg font-bold text-[#111110]">DI<span className="text-orange-500">-</span>Infotech</span>
        </div>

        <h2 className="font-display mx-auto mt-6 max-w-2xl text-3xl font-bold leading-tight tracking-tight text-[#111110] sm:text-5xl">
          Ready for a WordPress site that works as hard as you do?
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-sm text-black/55 sm:text-base">
          Tell us about your project. We reply within one business day with honest advice and a clear quote.
        </p>
        <button
          onClick={openLeadModal}
          className="group mt-8 inline-flex items-center gap-2 rounded-full bg-orange-500 px-10 py-4 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.03] hover:bg-[#111110]"
        >
          Get a Free Quote
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t-2 border-black/5 pt-8 text-sm text-black/60">
          <span className="flex items-center gap-2"><Mail className="h-4 w-4 text-orange-500" /> hello@diinfotech.com</span>
          <span className="flex items-center gap-2"><Phone className="h-4 w-4 text-orange-500" /> +91 98110 00000</span>
          <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-orange-500" /> Delhi, India</span>
        </div>
        <p className="mt-6 text-xs text-black/35">&copy; {new Date().getFullYear()} DI Infotech. All rights reserved. Crafted with obsessive attention to detail.</p>
      </div>
    </div>
  );
}
