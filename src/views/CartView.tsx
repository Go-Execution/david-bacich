import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Trash,
  Plus,
  Minus,
  ShieldCheck,
  Package,
  Tag,
  SealCheck,
} from '@phosphor-icons/react';
import { useStore } from '../context/StoreContext';
import { ART_PRODUCTS } from '../data/catalog';

const FREE_CRATE_THRESHOLD = 500;

export function CartView() {
  const {
    cart,
    subtotal,
    discountAmount,
    promoCode,
    applyPromoCode,
    removePromoCode,
    updateQuantity,
    removeFromCart,
    addToCart,
    navigate,
    sfxBoop,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoMsg, setPromoMsg] = useState<string | null>(null);

  const shippingEstimate = subtotal === 0 ? 0 : subtotal >= FREE_CRATE_THRESHOLD ? 0 : 25;
  const total = Math.max(0, subtotal - discountAmount) + shippingEstimate;
  const remainingForCrate = Math.max(0, FREE_CRATE_THRESHOLD - subtotal);

  const handlePromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = applyPromoCode(promoInput);
    setPromoMsg(res.message);
    if (res.ok) setPromoInput('');
  };

  const collectorPack = ART_PRODUCTS[7]; // Atelier Drop 07 Collector Pack ($115)
  const hasPack = cart.some((c) => c.product.id === collectorPack.id);

  return (
    <div data-agent="cart-page" className="min-h-[100dvh] pt-28 pb-24">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-8">
          <div>
            <p className="font-mono-label text-xs tracking-[0.2em] text-[#C4F53A] uppercase">
              ATELIER ACQUISITION BAG
            </p>
            <h1
              id="view-heading"
              tabIndex={-1}
              className="mt-2 font-display text-4xl font-extrabold tracking-tight text-[#F4F2EC] focus:outline-none sm:text-5xl"
            >
              Your Collector Bag.
            </h1>
          </div>

          <button
            type="button"
            onClick={() => {
              sfxBoop();
              navigate({ name: 'shop', filterStyle: 'all' });
            }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#131317] px-5 py-2.5 text-xs font-semibold text-[#F4F2EC] transition hover:border-[#C4F53A] hover:text-[#C4F53A]"
          >
            <ArrowLeft weight="bold" className="h-4 w-4" />
            <span>Continue Browsing Art</span>
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="mt-14 rounded-[36px] border border-white/12 bg-[#131317] p-12 text-center">
            <Package weight="duotone" className="mx-auto h-14 w-14 text-[#C4F53A]" />
            <h2 className="mt-4 font-display text-3xl font-bold text-[#F4F2EC]">
              Your Collector Bag is empty
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#9E9A91]">
              Discover 1-of-1 impasto canvases, mixed-media shadow crates, and signed fluorescent risographs.
            </p>
            <button
              type="button"
              onClick={() => navigate({ name: 'shop', filterStyle: 'all' })}
              className="mt-8 rounded-full bg-[#C4F53A] px-8 py-4 text-sm font-bold text-[#0A0A0C] transition hover:bg-[#d2ff59]"
            >
              Explore Available Works
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Items List */}
            <div className="space-y-6 lg:col-span-8">
              {/* Crate Progress Banner */}
              <div className="rounded-3xl border border-white/12 bg-[#131317] p-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 font-semibold text-[#F4F2EC]">
                    <Package weight="duotone" className="h-5 w-5 text-[#C4F53A]" />
                    {remainingForCrate === 0
                      ? 'Complimentary White-Glove Wood Art Crate unlocked!'
                      : `Add $${remainingForCrate} more to unlock Free White-Glove Wood Art Crate`}
                  </span>
                  <span className="font-mono-label text-xs text-[#C4F53A]">
                    {Math.min(100, Math.round((subtotal / FREE_CRATE_THRESHOLD) * 100))}%
                  </span>
                </div>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-[#C4F53A] transition-all duration-500"
                    style={{
                      width: `${Math.min(100, Math.round((subtotal / FREE_CRATE_THRESHOLD) * 100))}%`,
                    }}
                  />
                </div>
              </div>

              {/* Line Items */}
              <ul className="space-y-4">
                {cart.map((item) => (
                  <li
                    key={item.key}
                    className="flex flex-col gap-5 rounded-[28px] border border-white/12 bg-[#131317] p-5 sm:flex-row sm:items-center"
                  >
                    <button
                      type="button"
                      onClick={() => navigate({ name: 'product', slug: item.product.slug })}
                      className="h-32 w-32 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A0C]"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.title}
                        className="h-full w-full object-cover"
                      />
                    </button>

                    <div className="flex flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-center">
                      <div>
                        <span className="font-mono-label text-[10px] tracking-[0.16em] text-[#C4F53A] uppercase">
                          {item.product.artstyleLabel} · {item.product.coaCode}
                        </span>
                        <button
                          type="button"
                          onClick={() => navigate({ name: 'product', slug: item.product.slug })}
                          className="mt-1 block text-left font-display text-xl font-bold text-[#F4F2EC] hover:text-[#C4F53A]"
                        >
                          {item.product.title}
                        </button>
                        <p className="mt-1 text-xs text-[#9E9A91]">
                          {item.editionLabel} · {item.frameLabel} · {item.dimensions}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-6 sm:justify-end">
                        {item.product.isOneOfOne ? (
                          <span className="rounded-full border border-[#C4F53A]/35 bg-[#C4F53A]/10 px-3 py-1 font-mono-label text-[10px] font-bold text-[#C4F53A]">
                            1-OF-1
                          </span>
                        ) : (
                          <div className="flex items-center gap-2 rounded-full border border-white/15 bg-[#1C1C22] p-1">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() => updateQuantity(item.key, -1)}
                              className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-white/10"
                            >
                              <Minus weight="bold" className="h-3.5 w-3.5" />
                            </button>
                            <span className="font-mono-label min-w-6 text-center text-xs font-bold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() => updateQuantity(item.key, 1)}
                              className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-white/10"
                            >
                              <Plus weight="bold" className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}

                        <span className="font-mono-label min-w-20 text-right text-lg font-bold text-[#F4F2EC]">
                          ${(item.unitPrice * item.quantity).toLocaleString()}
                        </span>

                        <button
                          type="button"
                          aria-label={`Remove ${item.product.title}`}
                          onClick={() => removeFromCart(item.key)}
                          className="rounded-full p-2 text-[#9E9A91] transition hover:bg-white/10 hover:text-red-400"
                        >
                          <Trash weight="bold" className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Studio Collector Add-on Upsell */}
              {!hasPack && (
                <div className="flex flex-col justify-between gap-4 rounded-3xl border border-dashed border-[#C4F53A]/40 bg-[#131317]/60 p-5 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-4">
                    <img
                      src={collectorPack.image}
                      alt={collectorPack.title}
                      className="h-16 w-16 rounded-2xl object-cover"
                    />
                    <div>
                      <p className="font-mono-label text-[10px] font-bold text-[#C4F53A] uppercase">
                        STUDIO EPHEMERA ADD-ON
                      </p>
                      <p className="font-display text-base font-bold text-[#F4F2EC]">
                        {collectorPack.title}
                      </p>
                      <p className="text-xs text-[#9E9A91]">
                        Signed 12x12 mini riso + 3 holo art cards + 5 vinyl studio stickers
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => addToCart(collectorPack, { openDrawer: false })}
                    className="shrink-0 rounded-full border border-[#C4F53A] bg-[#C4F53A]/15 px-5 py-2.5 text-xs font-bold text-[#C4F53A] transition hover:bg-[#C4F53A] hover:text-[#0A0A0C]"
                  >
                    Add Folio +$115
                  </button>
                </div>
              )}
            </div>

            {/* Right Summary Card */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 rounded-[32px] border border-white/12 bg-[#131317] p-6 sm:p-8">
                <h2 className="font-display text-2xl font-bold text-[#F4F2EC]">
                  Acquisition Summary
                </h2>

                <form onSubmit={handlePromo} className="mt-5">
                  {promoCode ? (
                    <div className="flex items-center justify-between rounded-2xl border border-[#C4F53A]/40 bg-[#C4F53A]/10 px-4 py-2.5 text-xs">
                      <span className="flex items-center gap-1.5 font-mono-label font-bold text-[#C4F53A]">
                        <Tag weight="fill" className="h-4 w-4" />
                        {promoCode} (-${discountAmount.toLocaleString()})
                      </span>
                      <button
                        type="button"
                        onClick={removePromoCode}
                        className="text-[#F4F2EC]/80 underline"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <label htmlFor="cart-page-promo" className="sr-only">
                        Collector privilege code
                      </label>
                      <input
                        id="cart-page-promo"
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Privilege code (BACICH15)"
                        className="min-w-0 flex-1 rounded-full border border-white/15 bg-[#1C1C22] px-4 py-2.5 text-xs text-[#F4F2EC] placeholder:text-[#9E9A91] focus:border-[#C4F53A] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="rounded-full border border-white/20 bg-[#1C1C22] px-4 py-2.5 text-xs font-bold text-[#F4F2EC] hover:border-[#C4F53A]"
                      >
                        Apply
                      </button>
                    </div>
                  )}
                  {promoMsg && !promoCode && (
                    <p className="mt-1.5 text-xs text-[#9E9A91]">{promoMsg}</p>
                  )}
                </form>

                <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
                  <div className="flex justify-between text-[#9E9A91]">
                    <dt>Artworks Subtotal</dt>
                    <dd className="font-mono-label text-[#F4F2EC]">
                      ${subtotal.toLocaleString()}
                    </dd>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-[#C4F53A]">
                      <dt>Collector Privilege (15%)</dt>
                      <dd className="font-mono-label">-${discountAmount.toLocaleString()}</dd>
                    </div>
                  )}
                  <div className="flex justify-between text-[#9E9A91]">
                    <dt>Insured Art Crate / Tube</dt>
                    <dd className="font-mono-label text-[#F4F2EC]">
                      {shippingEstimate === 0 ? 'FREE' : `$${shippingEstimate}`}
                    </dd>
                  </div>
                  <div className="flex justify-between text-[#9E9A91]">
                    <dt>Signed Holographic COA</dt>
                    <dd className="font-mono-label text-[#C4F53A]">INCLUDED</dd>
                  </div>
                  <div className="flex justify-between border-t border-white/10 pt-4 text-lg font-bold text-[#F4F2EC]">
                    <dt>Total</dt>
                    <dd className="font-mono-label text-2xl text-[#C4F53A]">
                      ${total.toLocaleString()}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  data-agent="cart-page-proceed-checkout"
                  onClick={() => {
                    sfxBoop();
                    navigate({ name: 'checkout' });
                  }}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#C4F53A] px-6 py-4 text-sm font-bold text-[#0A0A0C] shadow-[0_12px_36px_rgba(196,245,58,0.25)] transition hover:scale-[1.01] hover:bg-[#d2ff59] active:scale-[0.98]"
                >
                  <span>Proceed to Collector Checkout</span>
                  <ArrowRight weight="bold" className="h-4 w-4" />
                </button>

                <div className="mt-5 space-y-2 text-xs text-[#9E9A91]">
                  <p className="flex items-center gap-2">
                    <ShieldCheck weight="fill" className="h-4 w-4 text-[#C4F53A]" />
                    <span>256-bit encrypted collector checkout</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <SealCheck weight="fill" className="h-4 w-4 text-[#C4F53A]" />
                    <span>Registered in the David Bacich Studio Archive</span>
                  </p>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
