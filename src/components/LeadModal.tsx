import { useEffect, useState } from 'react';
import { X, CircleCheck, Loader2, Send } from 'lucide-react';

let openHandler: (() => void) | null = null;

export function openLeadModal() {
  if (openHandler) openHandler();
}

type Status = 'idle' | 'sending' | 'done' | 'error';

export default function LeadModal() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  useEffect(() => {
    openHandler = () => setOpen(true);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => { openHandler = null; window.removeEventListener('keydown', onKey); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    setError('');
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const { supabase } = await import('@/lib/supabase');
      const { error: dbError } = await supabase.from('wp_leads').insert({
        name: String(data.name || ''),
        email: String(data.email || ''),
        website: String(data.website || ''),
        budget: String(data.budget || ''),
        message: String(data.message || ''),
      });
      if (dbError) throw dbError;
      setStatus('done');
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setStatus('error');
    }
  };

  const inputCls =
    'w-full rounded-xl border-2 border-black/15 bg-white px-4 py-3 text-sm text-[#111110] placeholder:text-black/40 outline-none transition-all duration-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20';

  return (
    <div
      className={'fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ' + (open ? 'visible opacity-100' : 'invisible opacity-0')}
    >
      <div className="absolute inset-0 bg-[#111110]/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
      <div
        className={
          'relative w-full max-w-md rounded-2xl border-2 border-[#111110] bg-[#f4f1ea] p-8 shadow-[10px_10px_0_#111110] transition-all duration-300 ' +
          (open ? 'translate-y-0 scale-100' : 'translate-y-6 scale-95')
        }
      >
        <button
          onClick={() => setOpen(false)}
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border-2 border-[#111110] bg-white text-[#111110] transition-colors hover:bg-[#111110] hover:text-white"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        {status === 'done' ? (
          <div className="py-10 text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full border-2 border-[#111110] bg-orange-500 text-white">
              <CircleCheck className="h-8 w-8" />
            </div>
            <h3 className="font-display mt-6 text-2xl font-bold text-[#111110]">Request received!</h3>
            <p className="mt-3 text-sm leading-relaxed text-black/60">
              Thanks for reaching out. Our WordPress team will get back to you within one business day.
            </p>
            <button
              onClick={() => { setOpen(false); setStatus('idle'); }}
              className="mt-8 rounded-full bg-[#111110] px-8 py-3 text-sm font-semibold text-[#f4f1ea] transition-colors hover:bg-orange-500"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <h3 className="font-display text-2xl font-bold text-[#111110]">Start your project</h3>
            <p className="mt-2 text-sm text-black/55">A few details and we will send a free quote within one business day.</p>

            <form onSubmit={submit} className="mt-6 space-y-4">
              <input required name="name" placeholder="Your name" className={inputCls} />
              <input required type="email" name="email" placeholder="Work email" className={inputCls} />
              <input name="website" placeholder="Current website (optional)" className={inputCls} />
              <select name="budget" defaultValue="" className={inputCls + ' appearance-none'}>
                <option value="" disabled>Budget range</option>
                <option value="under-1k">Under $1,000</option>
                <option value="1k-3k">$1,000 - $3,000</option>
                <option value="3k-10k">$3,000 - $10,000</option>
                <option value="10k+">$10,000+</option>
              </select>
              <textarea name="message" rows={3} placeholder="Tell us about your project..." className={inputCls + ' resize-none'} />
              {error && <p className="rounded-lg border-2 border-red-400/50 bg-red-50 px-4 py-2.5 text-xs text-red-600">{error}</p>}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="group flex w-full items-center justify-center gap-2 rounded-full bg-orange-500 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#111110] disabled:opacity-60"
              >
                {status === 'sending' ? (
                  <><Loader2 className="h-4 w-4 animate-spin" /> Sending...</>
                ) : (
                  <>Send Request <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></>
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
