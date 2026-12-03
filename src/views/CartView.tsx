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

const FREE_CRATE_THRESHOLD = 150;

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

  const collectorPack = ART_PRODUCTS[7];
  const hasPack = cart.some((c) => c.product.id === collectorPack.id);

  return (
    <div data-agent="cart-page" className="min-h-[100dvh] bg-[#F6F5F0] pt-28 pb-24 text-[#121215]">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#121215]/10 pb-8">
          <div>
            <p className="font-mono-label text-xs font-bold tracking-[0.2em] text-[#1F44D8] uppercase">
              ATELIER ACQUISITION BAG
            </p>
            <h1
              id="view-heading"
              tabIndex={-1}
              className="mt-2 font-display text-4xl font-extrabold tracking-tight text-[#121215] focus:outline-none sm:text-5xl"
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
            className="inline-flex items-center gap-2 rounded-full border border-[#121215]/12 bg-white px-5 py-2.5 text-xs font-semibold text-[#121215] shadow-xs transition hover:border-[#1F44D8] hover:text-[#1F44D8]"
          >
            <ArrowLeft weight="bold" className="h-4 w-4" />
            <span>Continue Browsing Art</span>
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="mt-14 rounded-[36px] border border-[#121215]/10 bg-white p-12 text-center shadow-xs">
            <Package weight="duotone" className="mx-auto h-14 w-14 text-[#1F44D8]" />
            <h2 className="mt-4 font-display text-3xl font-bold text-[#121215]">
              Your Collector Bag is empty
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#5A5852]">
              Discover 1-of-1 impasto canvases, mixed-media shadow crates, and signed fluorescent risographs.
            </p>
            <button
              type="button"
              onClick={() => navigate({ name: 'shop', filterStyle: 'all' })}
              className="mt-8 rounded-full bg-[#1F44D8] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#1836B2]"
            >
              Explore Available Works
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Items List */}
            <div className="space-y-6 lg:col-span-8">
              {/* Crate Progress Banner */}
              <div className="rounded-3xl border border-[#121215]/10 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 font-semibold text-[#121215]">
                    <Package weight="duotone" className="h-5 w-5 text-[#1F44D8]" />
                    {remainingForCrate === 0
                      ? 'Complimentary White-Glove Wood Art Crate unlocked!'
                      : `Add $${remainingForCrate} more to unlock Free White-Glove Wood Art Crate`}
                  </span>
                  <span className="font-mono-label text-xs font-bold text-[#1F44D8]">
                    {Math.min(100, Math.round((subtotal / FREE_CRATE_THRESHOLD) * 100))}%
                  </span>
                </div>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#121215]/10">
                  <div
                    className="h-full rounded-full bg-[#1F44D8] transition-all duration-500"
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
                    className="flex flex-col gap-5 rounded-[28px] border border-[#121215]/10 bg-white p-5 shadow-xs sm:flex-row sm:items-center"
                  >
                    <button
                      type="button"
                      onClick={() => navigate({ name: 'product', slug: item.product.slug })}
                      className="h-32 w-32 shrink-0 overflow-hidden rounded-2xl border border-[#121215]/10 bg-[#ECEAE2]"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.title}
                        className="h-full w-full object-cover"
                      />
                    </button>

                    <div className="flex flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-center">
                      <div>
                        <span className="font-mono-label text-[10px] font-bold tracking-[0.16em] text-[#1F44D8] uppercase">
                          {item.product.artstyleLabel} · {item.product.coaCode}
                        </span>
                        <button
                          type="button"
                          onClick={() => navigate({ name: 'product', slug: item.product.slug })}
                          className="mt-1 block text-left font-display text-xl font-bold text-[#121215] hover:text-[#1F44D8]"
                        >
                          {item.product.title}
                        </button>
                        <p className="mt-1 text-xs text-[#5A5852]">
                          {item.editionLabel} · {item.frameLabel} · {item.dimensions}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-6 sm:justify-end">
                        {item.product.isOneOfOne ? (
                          <span className="rounded-full border border-[#1F44D8]/25 bg-[#1F44D8]/10 px-3 py-1 font-mono-label text-[10px] font-bold text-[#1F44D8]">
                            1-OF-1
                          </span>
                        ) : (
                          <div className="flex items-center gap-2 rounded-full border border-[#121215]/12 bg-[#F6F5F0] p-1">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() => updateQuantity(item.key, -1)}
                              className="flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-2xs hover:bg-[#121215]/5"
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
                              className="flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-2xs hover:bg-[#121215]/5"
                            >
                              <Plus weight="bold" className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}

                        <span className="font-mono-label min-w-20 text-right text-lg font-bold text-[#121215]">
                          ${(item.unitPrice * item.quantity).toLocaleString()}
                        </span>

                        <button
                          type="button"
                          aria-label={`Remove ${item.product.title}`}
                          onClick={() => removeFromCart(item.key)}
                          className="rounded-full p-2 text-[#5A5852] transition hover:bg-[#121215]/6 hover:text-red-600"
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
                <div className="flex flex-col justify-between gap-4 rounded-3xl border border-dashed border-[#1F44D8]/35 bg-white/80 p-5 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-4">
                    <img
                      src={collectorPack.image}
                      alt={collectorPack.title}
                      className="h-16 w-16 rounded-2xl object-cover"
                    />
                    <div>
                      <p className="font-mono-label text-[10px] font-bold text-[#1F44D8] uppercase">
                        COMPANION STUDIO PRINT
                      </p>
                      <p className="font-display text-base font-bold text-[#121215]">
                        {collectorPack.title}
                      </p>
                      <p className="text-xs text-[#5A5852]">
                        Add the Normal Picture archival cotton-rag edition to complete your gallery wall
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => addToCart(collectorPack, { editionId: 'normal', openDrawer: false })}
                    className="shrink-0 rounded-full border border-[#1F44D8] bg-[#1F44D8]/10 px-5 py-2.5 text-xs font-bold text-[#1F44D8] transition hover:bg-[#1F44D8] hover:text-white"
                  >
                    Add Normal Print +$65
                  </button>
                </div>
              )}
            </div>

            {/* Right Summary Card */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 rounded-[32px] border border-[#121215]/10 bg-white p-6 shadow-[0_8px_30px_rgba(18,18,21,0.06)] sm:p-8">
                <h2 className="font-display text-2xl font-bold text-[#121215]">
                  Acquisition Summary
                </h2>

                <form onSubmit={handlePromo} className="mt-5">
                  {promoCode ? (
                    <div className="flex items-center justify-between rounded-2xl border border-[#1F44D8]/30 bg-[#1F44D8]/10 px-4 py-2.5 text-xs">
                      <span className="flex items-center gap-1.5 font-mono-label font-bold text-[#1F44D8]">
                        <Tag weight="fill" className="h-4 w-4" />
                        {promoCode} (-${discountAmount.toLocaleString()})
                      </span>
                      <button
                        type="button"
                        onClick={removePromoCode}
                        className="text-[#121215]/80 underline"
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
                        className="min-w-0 flex-1 rounded-full border border-[#121215]/15 bg-[#F6F5F0] px-4 py-2.5 text-xs text-[#121215] placeholder:text-[#5A5852] focus:border-[#1F44D8] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="rounded-full border border-[#121215]/15 bg-[#F6F5F0] px-4 py-2.5 text-xs font-bold text-[#121215] hover:border-[#1F44D8]"
                      >
                        Apply
                      </button>
                    </div>
                  )}
                  {promoMsg && !promoCode && (
                    <p className="mt-1.5 text-xs text-[#5A5852]">{promoMsg}</p>
                  )}
                </form>

                <dl className="mt-6 space-y-3 border-t border-[#121215]/10 pt-5 text-sm">
                  <div className="flex justify-between text-[#5A5852]">
                    <dt>Artworks Subtotal</dt>
                    <dd className="font-mono-label text-[#121215]">
                      ${subtotal.toLocaleString()}
                    </dd>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between font-medium text-[#1F44D8]">
                      <dt>Collector Privilege (15%)</dt>
                      <dd className="font-mono-label">-${discountAmount.toLocaleString()}</dd>
                    </div>
                  )}
                  <div className="flex justify-between text-[#5A5852]">
                    <dt>Insured Art Crate / Tube</dt>
                    <dd className="font-mono-label text-[#121215]">
                      {shippingEstimate === 0 ? 'FREE' : `$${shippingEstimate}`}
                    </dd>
                  </div>
                  <div className="flex justify-between text-[#5A5852]">
                    <dt>Signed Holographic COA</dt>
                    <dd className="font-mono-label font-bold text-[#1F44D8]">INCLUDED</dd>
                  </div>
                  <div className="flex justify-between border-t border-[#121215]/10 pt-4 text-lg font-bold text-[#121215]">
                    <dt>Total</dt>
                    <dd className="font-mono-label text-2xl text-[#1F44D8]">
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
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#1F44D8] px-6 py-4 text-sm font-bold text-white shadow-[0_12px_32px_rgba(31,68,216,0.28)] transition hover:scale-[1.01] hover:bg-[#1836B2] active:scale-[0.98]"
                >
                  <span>Proceed to Collector Checkout</span>
                  <ArrowRight weight="bold" className="h-4 w-4" />
                </button>

                <div className="mt-5 space-y-2 text-xs text-[#5A5852]">
                  <p className="flex items-center gap-2">
                    <ShieldCheck weight="fill" className="h-4 w-4 text-[#1F44D8]" />
                    <span>256-bit encrypted collector checkout</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <SealCheck weight="fill" className="h-4 w-4 text-[#1F44D8]" />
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
