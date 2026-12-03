import { useEffect, useRef, useState } from 'react';
import {
  X,
  Trash,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  Tag,
  Package,
} from '@phosphor-icons/react';
import { useStore } from '../context/StoreContext';

const FREE_CRATE_THRESHOLD = 150;

export function CartDrawer() {
  const {
    cart,
    cartCount,
    subtotal,
    discountAmount,
    promoCode,
    applyPromoCode,
    removePromoCode,
    updateQuantity,
    removeFromCart,
    isCartDrawerOpen,
    closeCartDrawer,
    navigate,
    sfxBoop,
  } = useStore();

  const dialogRef = useRef<HTMLDialogElement>(null);
  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isCartDrawerOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isCartDrawerOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      closeCartDrawer();
    };

    const handleClickFallback = (event: MouseEvent) => {
      if ('closedBy' in HTMLDialogElement.prototype) return;
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isInsideContent =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!isInsideContent) {
        dialog.close();
      }
    };

    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('click', handleClickFallback);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('click', handleClickFallback);
    };
  }, [closeCartDrawer]);

  const remainingForFreeCrate = Math.max(0, FREE_CRATE_THRESHOLD - subtotal);
  const crateProgress = Math.min(100, Math.round((subtotal / FREE_CRATE_THRESHOLD) * 100));
  const netTotal = Math.max(0, subtotal - discountAmount);

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res.message);
    if (res.ok) setPromoInput('');
  };

  return (
    <dialog
      ref={dialogRef}
      id="collector-cart-drawer"
      data-agent="cart-drawer"
      aria-labelledby="cart-drawer-title"
      {...({ closedby: 'any' } as Record<string, string>)}
      className="cart-dialog"
    >
      <div className="flex h-full flex-col bg-white text-[#121215]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#121215]/10 px-6 py-5">
          <div>
            <h2
              id="cart-drawer-title"
              className="font-display text-xl font-bold tracking-tight text-[#121215]"
            >
              Collector Bag ({cartCount})
            </h2>
            <p className="font-mono-label text-[11px] text-[#5A5852]">
              INSURED ATELIER DISPATCH · COA INCLUDED
            </p>
          </div>
          <button
            type="button"
            data-agent="close-cart-drawer"
            aria-label="Close collector bag"
            onClick={() => dialogRef.current?.close()}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#121215]/12 bg-[#F6F5F0] text-[#121215] transition duration-200 hover:border-[#1F44D8] hover:text-[#1F44D8] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#1F44D8] focus-visible:outline-none"
          >
            <X weight="bold" className="h-4 w-4" />
          </button>
        </div>

        {/* Insured Art Crate Progress Meter */}
        <div className="border-b border-[#121215]/10 bg-[#F6F5F0] px-6 py-3.5">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 font-medium text-[#121215]">
              <Package weight="duotone" className="h-4 w-4 text-[#1F44D8]" />
              {remainingForFreeCrate === 0
                ? 'Unlocked Free White-Glove Art Crate Shipping!'
                : `Add $${remainingForFreeCrate} more for Free Art Crate Shipping`}
            </span>
            <span className="font-mono-label text-[11px] font-bold text-[#1F44D8]">
              {crateProgress}%
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#121215]/10">
            <div
              className="h-full rounded-full bg-[#1F44D8] transition-all duration-500"
              style={{ width: `${crateProgress}%` }}
            />
          </div>
        </div>

        {/* Cart Items Scroll Area */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-3xl border border-[#121215]/10 bg-[#F6F5F0] text-[#1F44D8]">
                <Package weight="duotone" className="h-8 w-8" />
              </div>
              <p className="font-display text-xl font-bold text-[#121215]">
                Your walls are still quiet
              </p>
              <p className="mt-2 max-w-[26ch] text-sm text-[#5A5852]">
                Explore David Bacich originals, 3D shadow crates, and signed risographs.
              </p>
              <button
                type="button"
                onClick={() => {
                  dialogRef.current?.close();
                  navigate({ name: 'shop', filterStyle: 'all' });
                }}
                className="mt-6 rounded-full bg-[#1F44D8] px-6 py-3 text-sm font-bold text-white transition hover:scale-[1.02] hover:bg-[#1836B2] active:scale-[0.98]"
              >
                Browse Studio Works
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {cart.map((item) => (
                <li
                  key={item.key}
                  className="flex gap-4 rounded-2xl border border-[#121215]/10 bg-[#F6F5F0] p-3.5"
                >
                  <button
                    type="button"
                    onClick={() => {
                      dialogRef.current?.close();
                      navigate({ name: 'product', slug: item.product.slug });
                    }}
                    className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-[#121215]/10 bg-white focus-visible:ring-2 focus-visible:ring-[#1F44D8] focus-visible:outline-none"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.title}
                      className="h-full w-full object-cover transition duration-300 hover:scale-105"
                    />
                  </button>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            dialogRef.current?.close();
                            navigate({ name: 'product', slug: item.product.slug });
                          }}
                          className="truncate text-left font-display text-base font-bold text-[#121215] hover:text-[#1F44D8]"
                        >
                          {item.product.title}
                        </button>
                        <button
                          type="button"
                          aria-label={`Remove ${item.product.title}`}
                          onClick={() => removeFromCart(item.key)}
                          className="rounded-lg p-1 text-[#5A5852] transition hover:bg-[#121215]/8 hover:text-red-600 active:scale-[0.96]"
                        >
                          <Trash weight="bold" className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="mt-0.5 text-xs text-[#5A5852]">
                        {item.editionLabel} · {item.frameLabel}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      {item.product.isOneOfOne ? (
                        <span className="rounded-full border border-[#1F44D8]/25 bg-[#1F44D8]/10 px-2.5 py-0.5 font-mono-label text-[10px] font-bold text-[#1F44D8]">
                          1-OF-1 ORIGINAL
                        </span>
                      ) : (
                        <div className="flex items-center gap-1 rounded-full border border-[#121215]/12 bg-white p-1">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => updateQuantity(item.key, -1)}
                            className="flex h-6 w-6 items-center justify-center rounded-full text-[#121215] hover:bg-[#121215]/8 active:scale-[0.95]"
                          >
                            <Minus weight="bold" className="h-3 w-3" />
                          </button>
                          <span className="font-mono-label min-w-6 text-center text-xs font-bold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => updateQuantity(item.key, 1)}
                            className="flex h-6 w-6 items-center justify-center rounded-full text-[#121215] hover:bg-[#121215]/8 active:scale-[0.95]"
                          >
                            <Plus weight="bold" className="h-3 w-3" />
                          </button>
                        </div>
                      )}

                      <span className="font-mono-label text-sm font-bold text-[#121215]">
                        ${(item.unitPrice * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Totals & Actions */}
        {cart.length > 0 && (
          <div className="border-t border-[#121215]/10 bg-[#F6F5F0] px-6 py-5">
            {/* Collector Promo Input */}
            <form onSubmit={handlePromoSubmit} className="mb-4">
              {promoCode ? (
                <div className="flex items-center justify-between rounded-xl border border-[#1F44D8]/30 bg-[#1F44D8]/10 px-3.5 py-2 text-xs">
                  <span className="flex items-center gap-1.5 font-mono-label font-bold text-[#1F44D8]">
                    <Tag weight="fill" className="h-3.5 w-3.5" />
                    {promoCode} (-${discountAmount.toLocaleString()})
                  </span>
                  <button
                    type="button"
                    onClick={removePromoCode}
                    className="text-[#121215]/75 underline hover:text-[#121215]"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <label htmlFor="drawer-promo-input" className="sr-only">
                    Collector privilege code
                  </label>
                  <input
                    id="drawer-promo-input"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Collector code (try BACICH15)"
                    className="flex-1 rounded-full border border-[#121215]/15 bg-white px-4 py-2 text-xs text-[#121215] placeholder:text-[#5A5852] focus:border-[#1F44D8] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-full border border-[#121215]/15 bg-white px-4 py-2 text-xs font-semibold text-[#121215] transition hover:border-[#1F44D8] hover:text-[#1F44D8] active:scale-[0.98]"
                  >
                    Apply
                  </button>
                </div>
              )}
              {promoFeedback && !promoCode && (
                <p className="mt-1.5 text-[11px] text-[#5A5852]">{promoFeedback}</p>
              )}
            </form>

            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#5A5852]">
                <span>Subtotal</span>
                <span className="font-mono-label text-[#121215]">
                  ${subtotal.toLocaleString()}
                </span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between font-medium text-[#1F44D8]">
                  <span>Collector Privilege</span>
                  <span className="font-mono-label">-${discountAmount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-[#121215]/10 pt-2 text-base font-bold text-[#121215]">
                <span>Estimated Total</span>
                <span className="font-mono-label text-lg text-[#1F44D8]">
                  ${netTotal.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2.5">
              <button
                type="button"
                data-agent="drawer-proceed-checkout"
                onClick={() => {
                  sfxBoop();
                  dialogRef.current?.close();
                  navigate({ name: 'checkout' });
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1F44D8] px-6 py-3.5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(31,68,216,0.28)] transition duration-200 hover:scale-[1.01] hover:bg-[#1836B2] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#1F44D8] focus-visible:outline-none"
              >
                <span>Proceed to Collector Checkout</span>
                <ArrowRight weight="bold" className="h-4 w-4" />
              </button>

              <button
                type="button"
                data-agent="drawer-view-cart-page"
                onClick={() => {
                  sfxBoop();
                  dialogRef.current?.close();
                  navigate({ name: 'cart' });
                }}
                className="w-full rounded-full border border-[#121215]/15 bg-white px-6 py-2.5 text-xs font-semibold text-[#121215]/85 transition hover:border-[#121215]/35 hover:text-[#121215] active:scale-[0.98]"
              >
                Open Full Collector Bag View
              </button>
            </div>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-[#5A5852]">
              <ShieldCheck weight="fill" className="h-4 w-4 text-[#1F44D8]" />
              <span>Signed Certificate of Authenticity &amp; full transit insurance</span>
            </p>
          </div>
        )}
      </div>
    </dialog>
  );
}
