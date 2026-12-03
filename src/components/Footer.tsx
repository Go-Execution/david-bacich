import { useState } from 'react';
import { ArrowUpRight, SealCheck, Sparkle } from '@phosphor-icons/react';
import { useStore } from '../context/StoreContext';
import { ARTSTYLE_COLLECTIONS } from '../data/catalog';

export function Footer() {
  const { navigate, openCartDrawer, showToast, sfxBoop } = useStore();
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const handleDispatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    sfxBoop();
    setJoined(true);
    setEmail('');
    showToast('Joined Drop 08 Collector Dispatch! Use code BACICH15 anytime.');
  };

  return (
    <footer
      data-agent="site-footer"
      className="relative border-t border-[#121215]/10 bg-[#ECEAE2] pt-20 pb-12 text-[#121215]"
    >
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Studio Column */}
          <div className="lg:col-span-5">
            <img
              src="/logo.png"
              alt="Bacich Arts · Artstyles Atelier"
              className="mb-5 h-12 w-auto object-contain sm:h-14"
            />
            <div className="inline-flex items-center gap-2 rounded-full border border-[#121215]/12 bg-white px-3.5 py-1.5 shadow-xs">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#1F44D8]" />
              <span className="font-mono-label text-[10px] tracking-[0.18em] text-[#121215]/85 uppercase">
                SYRACUSE &amp; NYC STUDIO · COMMISSIONS OPEN
              </span>
            </div>

            <h2 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-[#121215] md:text-4xl">
              Get first dibs before the paint dries.
            </h2>
            <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-[#5A5852]">
              One studio dispatch per drop. Private collector access 24 hours before public release, plus instant code{' '}
              <span className="font-mono-label font-bold text-[#1F44D8]">BACICH15</span>.
            </p>

            <form onSubmit={handleDispatchSubmit} className="mt-6 max-w-md">
              {joined ? (
                <div className="flex items-center gap-2 rounded-2xl border border-[#1F44D8]/30 bg-[#1F44D8]/10 px-4 py-3 text-sm font-medium text-[#1F44D8]">
                  <Sparkle weight="fill" className="h-4 w-4 shrink-0" />
                  <span>You are on the Studio Collector list. Code BACICH15 unlocked!</span>
                </div>
              ) : (
                <div className="flex rounded-full border border-[#121215]/15 bg-white p-1.5 shadow-xs focus-within:border-[#1F44D8]">
                  <label htmlFor="footer-dispatch-email" className="sr-only">
                    Email address for studio drop alerts
                  </label>
                  <input
                    id="footer-dispatch-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="collector@domain.com"
                    className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm text-[#121215] placeholder:text-[#5A5852] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-[#1F44D8] px-5 py-2.5 text-xs font-bold tracking-wide text-white uppercase transition hover:bg-[#1836B2] active:scale-[0.98]"
                  >
                    Join Drop List
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Artstyle Collections Links */}
          <div className="lg:col-span-3">
            <h3 className="font-mono-label text-xs tracking-[0.2em] text-[#5A5852] uppercase">
              Bacich Artstyles
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {ARTSTYLE_COLLECTIONS.map((col) => (
                <li key={col.id}>
                  <button
                    type="button"
                    onClick={() => navigate({ name: 'shop', filterStyle: col.id })}
                    className="group inline-flex items-center gap-1.5 font-medium text-[#121215]/85 transition hover:text-[#1F44D8]"
                  >
                    <span className="font-mono-label text-xs text-[#5A5852]">{col.index}</span>
                    <span>{col.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Store Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-mono-label text-xs tracking-[0.2em] text-[#5A5852] uppercase">
              Collector Store
            </h3>
            <ul className="mt-4 space-y-3 text-sm font-medium">
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'home' })}
                  className="text-[#121215]/85 transition hover:text-[#1F44D8]"
                >
                  Flagship Atelier
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'shop', filterStyle: 'all' })}
                  className="text-[#121215]/85 transition hover:text-[#1F44D8]"
                >
                  All Available Works
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'product', slug: 'harbor-mooring-26' })}
                  className="text-[#121215]/85 transition hover:text-[#1F44D8]"
                >
                  Product Page
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openCartDrawer}
                  className="text-[#121215]/85 transition hover:text-[#1F44D8]"
                >
                  Slide-Over Bag
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'cart' })}
                  className="text-[#121215]/85 transition hover:text-[#1F44D8]"
                >
                  Full Cart Page
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'checkout' })}
                  className="text-[#121215]/85 transition hover:text-[#1F44D8]"
                >
                  Collector Checkout
                </button>
              </li>
            </ul>
          </div>

          {/* Provenance Guarantee */}
          <div className="lg:col-span-2">
            <div className="rounded-3xl border border-[#121215]/10 bg-white p-5 shadow-xs">
              <SealCheck weight="fill" className="h-7 w-7 text-[#1F44D8]" />
              <p className="mt-3 font-display text-base font-bold text-[#121215]">
                Signed Studio Provenance
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5A5852]">
                Every canvas, box assemblage, and risograph ships with a serialized holographic Certificate of Authenticity signed by David Bacich.
              </p>
            </div>
          </div>
        </div>

        {/* Giant Bottom Wordmark & Copyright */}
        <div className="mt-16 border-t border-[#121215]/10 pt-10">
          <div className="flex flex-col items-start justify-between gap-4 text-xs text-[#5A5852] sm:flex-row sm:items-center">
            <p>© 2026 David Bacich Studio · Bacich Artstyles®. All rights reserved.</p>
            <p className="font-mono-label text-[11px] uppercase">
              WORLDWIDE CRATE SHIPPING · ARCHIVAL GRADE 100+ YRS
            </p>
          </div>
          <p
            aria-hidden="true"
            className="mt-6 select-none text-center font-display text-[13vw] leading-[0.82] font-extrabold tracking-[-0.05em] text-[#121215]/[0.05]"
          >
            BACICH ARTSTYLES
          </p>
        </div>
      </div>
    </footer>
  );
}
