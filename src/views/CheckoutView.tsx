import { useState } from 'react';
import {
  ArrowLeft,
  LockKey,
  SealCheck,
  CheckCircle,
  Package,
  Sparkle,
  CreditCard,
} from '@phosphor-icons/react';
import { useStore } from '../context/StoreContext';

const FREE_CRATE_THRESHOLD = 500;

export function CheckoutView() {
  const {
    cart,
    subtotal,
    discountAmount,
    lastOrder,
    completeOrder,
    navigate,
    sfxBoop,
  } = useStore();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('United States');
  const [billingDifferent, setBillingDifferent] = useState(false);
  const [billingAddress, setBillingAddress] = useState('');
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'crate'>(
    subtotal >= FREE_CRATE_THRESHOLD ? 'crate' : 'standard'
  );

  const [ccName, setCcName] = useState('');
  const [ccNumber, setCcNumber] = useState('');
  const [ccExp, setCcExp] = useState('');
  const [ccCsc, setCcCsc] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const shippingCost =
    shippingMethod === 'crate'
      ? subtotal >= FREE_CRATE_THRESHOLD
        ? 0
        : 65
      : subtotal >= FREE_CRATE_THRESHOLD
      ? 0
      : 25;

  const finalTotal = Math.max(0, subtotal - discountAmount) + shippingCost;

  const formatCardNumber = (val: string) => {
    const digits = val.replace(/[^\d]/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatExpiry = (val: string) => {
    const digits = val.replace(/[^\d]/g, '').slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setSubmitting(true);
    window.setTimeout(() => {
      completeOrder({
        collectorName: fullName,
        email,
        shippingAddress: `${streetAddress}, ${city} ${postalCode}, ${country}`,
        shippingMethodLabel:
          shippingMethod === 'crate'
            ? 'White-Glove Museum Wood Crate'
            : 'Insured Archival Studio Cylinder',
        items: [...cart],
        subtotal,
        discount: discountAmount,
        shippingCost,
        total: finalTotal,
      });
      setSubmitting(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 450);
  };

  if (lastOrder && cart.length === 0) {
    return (
      <div data-agent="order-confirmation" className="min-h-[100dvh] bg-[#F6F5F0] pt-28 pb-24 text-[#121215]">
        <div className="mx-auto max-w-3xl px-4 md:px-8">
          <div className="overflow-hidden rounded-[36px] border border-[#1F44D8]/30 bg-white p-8 shadow-[0_24px_64px_rgba(31,68,216,0.12)] sm:p-12">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#121215]/10 pb-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#1F44D8] px-4 py-1.5 font-mono-label text-xs font-bold text-white">
                <CheckCircle weight="fill" className="h-4 w-4" />
                <span>ACQUISITION CONFIRMED · {lastOrder.orderNumber}</span>
              </div>
              <span className="font-mono-label text-xs text-[#5A5852]">{lastOrder.createdAt}</span>
            </div>

            <h1
              id="view-heading"
              tabIndex={-1}
              className="mt-6 font-display text-3xl font-extrabold tracking-tight text-[#121215] focus:outline-none sm:text-5xl"
            >
              Welcome to the Bacich Archive, {lastOrder.collectorName}.
            </h1>
            <p className="mt-3 text-base text-[#5A5852]">
              David&apos;s studio team is preparing your custom crate and hand-signing your holographic Certificate of Authenticity. Dispatch confirmation has been sent to{' '}
              <strong className="text-[#121215]">{lastOrder.email}</strong>.
            </p>

            {/* Digital Certificate of Authenticity Preview Stub */}
            <div className="mt-8 rounded-3xl border border-dashed border-[#1F44D8]/40 bg-[#F6F5F0] p-6">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2.5 font-mono-label text-xs font-bold text-[#1F44D8]">
                  <img
                    src="/logo-mark.png"
                    alt="Bacich Arts Emblem"
                    className="h-7 w-7 object-contain"
                  />
                  STUDIO CERTIFICATE OF AUTHENTICITY
                </span>
                <span className="font-mono-label text-[11px] text-[#5A5852]">
                  ARCHIVE #{lastOrder.orderNumber}
                </span>
              </div>

              <ul className="mt-4 divide-y border-[#121215]/10 divide-[#121215]/10">
                {lastOrder.items.map((item) => (
                  <li key={item.key} className="flex items-center justify-between py-3 text-sm">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.product.image}
                        alt={item.product.title}
                        className="h-12 w-12 rounded-xl object-cover"
                      />
                      <div>
                        <p className="font-display font-bold text-[#121215]">
                          {item.product.title} (x{item.quantity})
                        </p>
                        <p className="text-xs text-[#5A5852]">
                          {item.editionLabel} · {item.frameLabel}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono-label font-bold text-[#121215]">
                      ${(item.unitPrice * item.quantity).toLocaleString()}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#121215]/10 pt-4 text-xs text-[#5A5852]">
                <span>Destination: {lastOrder.shippingAddress}</span>
                <span className="font-mono-label text-base font-bold text-[#1F44D8]">
                  Total Paid: ${lastOrder.total.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => {
                  sfxBoop();
                  navigate({ name: 'home' });
                }}
                className="rounded-full bg-[#1F44D8] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#1836B2]"
              >
                Return to Flagship Atelier
              </button>
              <button
                type="button"
                onClick={() => {
                  sfxBoop();
                  navigate({ name: 'shop', filterStyle: 'all' });
                }}
                className="rounded-full border border-[#121215]/15 bg-[#F6F5F0] px-7 py-3.5 text-sm font-semibold text-[#121215] hover:border-[#121215]/35"
              >
                Continue Collecting
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div data-agent="checkout-page" className="min-h-[100dvh] bg-[#F6F5F0] pt-28 pb-24 text-[#121215]">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#121215]/10 pb-6">
          <div>
            <p className="font-mono-label text-xs font-bold tracking-[0.2em] text-[#1F44D8] uppercase">
              STEP 2 OF 2 · ENCRYPTED STUDIO ACQUISITION
            </p>
            <h1
              id="view-heading"
              tabIndex={-1}
              className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#121215] focus:outline-none sm:text-5xl"
            >
              Collector Checkout.
            </h1>
          </div>

          <button
            type="button"
            onClick={() => navigate({ name: 'cart' })}
            className="inline-flex items-center gap-2 rounded-full border border-[#121215]/12 bg-white px-4 py-2 text-xs font-semibold text-[#121215] shadow-xs hover:border-[#1F44D8]"
          >
            <ArrowLeft weight="bold" className="h-4 w-4" />
            <span>Back to Collector Bag</span>
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="rounded-[32px] border border-[#121215]/10 bg-white p-12 text-center shadow-xs">
            <Sparkle weight="duotone" className="mx-auto h-10 w-10 text-[#1F44D8]" />
            <h2 className="mt-4 font-display text-2xl font-bold text-[#121215]">
              No artworks in your Collector Bag yet
            </h2>
            <button
              type="button"
              onClick={() => navigate({ name: 'shop', filterStyle: 'all' })}
              className="mt-6 rounded-full bg-[#1F44D8] px-6 py-3 text-xs font-bold text-white"
            >
              Browse Artworks
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Form Column */}
            <div className="space-y-8 lg:col-span-7">
              {/* 1. Collector Identity & Delivery Address */}
              <section
                aria-labelledby="shipping-section-heading"
                className="rounded-[32px] border border-[#121215]/10 bg-white p-6 shadow-xs sm:p-8"
              >
                <h2
                  id="shipping-section-heading"
                  className="font-display text-2xl font-bold text-[#121215]"
                >
                  1. Collector &amp; Crate Destination
                </h2>
                <p className="mt-1 text-xs text-[#5A5852]">
                  Your name below will also be inscribed in the David Bacich Studio Provenance Ledger.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="collector-fullname"
                      className="block text-xs font-semibold text-[#121215]"
                    >
                      Collector Full Name
                    </label>
                    <input
                      id="collector-fullname"
                      name="fullname"
                      type="text"
                      autoComplete="name"
                      enterKeyHint="next"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="mt-2 w-full rounded-2xl border border-[#121215]/15 bg-[#F6F5F0] px-4 py-3 text-sm text-[#121215] placeholder:text-[#5A5852]/65 focus:border-[#1F44D8] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="collector-email"
                      className="block text-xs font-semibold text-[#121215]"
                    >
                      Email for COA &amp; Tracking
                    </label>
                    <input
                      id="collector-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      enterKeyHint="next"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@studio.com"
                      className="mt-2 w-full rounded-2xl border border-[#121215]/15 bg-[#F6F5F0] px-4 py-3 text-sm text-[#121215] placeholder:text-[#5A5852]/65 focus:border-[#1F44D8] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="collector-phone"
                      className="block text-xs font-semibold text-[#121215]"
                    >
                      Courier Phone (Optional)
                    </label>
                    <input
                      id="collector-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      enterKeyHint="next"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 917 555 0148"
                      className="mt-2 w-full rounded-2xl border border-[#121215]/15 bg-[#F6F5F0] px-4 py-3 text-sm text-[#121215] placeholder:text-[#5A5852]/65 focus:border-[#1F44D8] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="shipping-street"
                      className="block text-xs font-semibold text-[#121215]"
                    >
                      Delivery Street Address (Loft, Apt, Suite, Floor)
                    </label>
                    <textarea
                      id="shipping-street"
                      name="shipping-address"
                      rows={2}
                      autoComplete="shipping street-address"
                      required
                      value={streetAddress}
                      onChange={(e) => setStreetAddress(e.target.value)}
                      placeholder="412 Mercer St, Loft 4B"
                      className="mt-2 w-full rounded-2xl border border-[#121215]/15 bg-[#F6F5F0] px-4 py-3 text-sm text-[#121215] placeholder:text-[#5A5852]/65 focus:border-[#1F44D8] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="shipping-city"
                      className="block text-xs font-semibold text-[#121215]"
                    >
                      City
                    </label>
                    <input
                      id="shipping-city"
                      name="city"
                      type="text"
                      autoComplete="shipping address-level2"
                      enterKeyHint="next"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="New York"
                      className="mt-2 w-full rounded-2xl border border-[#121215]/15 bg-[#F6F5F0] px-4 py-3 text-sm text-[#121215] placeholder:text-[#5A5852]/65 focus:border-[#1F44D8] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="shipping-postal"
                      className="block text-xs font-semibold text-[#121215]"
                    >
                      Postal / ZIP Code
                    </label>
                    <input
                      id="shipping-postal"
                      name="postal-code"
                      type="text"
                      autoComplete="shipping postal-code"
                      enterKeyHint="next"
                      required
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="10013"
                      className="mt-2 w-full rounded-2xl border border-[#121215]/15 bg-[#F6F5F0] px-4 py-3 text-sm text-[#121215] placeholder:text-[#5A5852]/65 focus:border-[#1F44D8] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="shipping-country"
                      className="block text-xs font-semibold text-[#121215]"
                    >
                      Country / Region
                    </label>
                    <input
                      id="shipping-country"
                      name="country"
                      type="text"
                      autoComplete="shipping country-name"
                      required
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="mt-2 w-full rounded-2xl border border-[#121215]/15 bg-[#F6F5F0] px-4 py-3 text-sm text-[#121215] focus:border-[#1F44D8] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-5 border-t border-[#121215]/10 pt-4">
                  <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs text-[#121215]/85">
                    <input
                      type="checkbox"
                      checked={!billingDifferent}
                      onChange={(e) => setBillingDifferent(!e.target.checked)}
                      className="h-4 w-4 accent-[#1F44D8]"
                    />
                    <span>Billing address matches crate delivery address</span>
                  </label>

                  {billingDifferent && (
                    <div className="mt-4">
                      <label
                        htmlFor="billing-street"
                        className="block text-xs font-semibold text-[#121215]"
                      >
                        Billing Address
                      </label>
                      <textarea
                        id="billing-street"
                        name="billing-address"
                        rows={2}
                        autoComplete="billing street-address"
                        required={billingDifferent}
                        value={billingAddress}
                        onChange={(e) => setBillingAddress(e.target.value)}
                        className="mt-2 w-full rounded-2xl border border-[#121215]/15 bg-[#F6F5F0] px-4 py-3 text-sm text-[#121215] focus:border-[#1F44D8] focus:bg-white focus:outline-none"
                      />
                    </div>
                  )}
                </div>
              </section>

              {/* 2. Art Transit Method */}
              <section
                aria-labelledby="transit-section-heading"
                className="rounded-[32px] border border-[#121215]/10 bg-white p-6 shadow-xs sm:p-8"
              >
                <h2
                  id="transit-section-heading"
                  className="font-display text-2xl font-bold text-[#121215]"
                >
                  2. Art Handling &amp; Transit
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => {
                      sfxBoop();
                      setShippingMethod('standard');
                    }}
                    className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition ${
                      shippingMethod === 'standard'
                        ? 'border-[#1F44D8] bg-[#1F44D8]/8'
                        : 'border-[#121215]/12 bg-[#F6F5F0]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-bold text-[#121215]">
                        Insured Studio Cylinder
                      </span>
                      <Package weight="duotone" className="h-5 w-5 text-[#1F44D8]" />
                    </div>
                    <p className="mt-1 text-xs text-[#5A5852]">
                      5 to 7 business days · Full damage &amp; loss protection
                    </p>
                    <span className="mt-3 font-mono-label text-xs font-bold text-[#1F44D8]">
                      {subtotal >= FREE_CRATE_THRESHOLD ? 'FREE' : '$25'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      sfxBoop();
                      setShippingMethod('crate');
                    }}
                    className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition ${
                      shippingMethod === 'crate'
                        ? 'border-[#1F44D8] bg-[#1F44D8]/8'
                        : 'border-[#121215]/12 bg-[#F6F5F0]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-bold text-[#121215]">
                        White-Glove Wood Crate
                      </span>
                      <SealCheck weight="fill" className="h-5 w-5 text-[#1F44D8]" />
                    </div>
                    <p className="mt-1 text-xs text-[#5A5852]">
                      Priority 2 to 4 day art courier · Foam-lined timber box
                    </p>
                    <span className="mt-3 font-mono-label text-xs font-bold text-[#1F44D8]">
                      {subtotal >= FREE_CRATE_THRESHOLD ? 'FREE (UNLOCKED)' : '$65'}
                    </span>
                  </button>
                </div>
              </section>

              {/* 3. Payment Card Details */}
              <section
                aria-labelledby="payment-section-heading"
                className="rounded-[32px] border border-[#121215]/10 bg-white p-6 shadow-xs sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <h2
                    id="payment-section-heading"
                    className="font-display text-2xl font-bold text-[#121215]"
                  >
                    3. Collector Payment
                  </h2>
                  <CreditCard weight="duotone" className="h-6 w-6 text-[#1F44D8]" />
                </div>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="cc-name"
                      className="block text-xs font-semibold text-[#121215]"
                    >
                      Name on Card
                    </label>
                    <input
                      id="cc-name"
                      name="cc-name"
                      type="text"
                      autoComplete="cc-name"
                      enterKeyHint="next"
                      maxLength={60}
                      required
                      value={ccName}
                      onChange={(e) => setCcName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="mt-2 w-full rounded-2xl border border-[#121215]/15 bg-[#F6F5F0] px-4 py-3 text-sm text-[#121215] placeholder:text-[#5A5852]/65 focus:border-[#1F44D8] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="cc-number"
                      className="block text-xs font-semibold text-[#121215]"
                    >
                      Card Number
                    </label>
                    <input
                      id="cc-number"
                      name="cc-number"
                      type="text"
                      inputMode="numeric"
                      autoComplete="cc-number"
                      enterKeyHint="next"
                      maxLength={19}
                      pattern="[\d ]{13,19}"
                      required
                      value={ccNumber}
                      onChange={(e) => setCcNumber(formatCardNumber(e.target.value))}
                      placeholder="4242 4242 4242 4242"
                      className="mt-2 w-full rounded-2xl border border-[#121215]/15 bg-[#F6F5F0] px-4 py-3 font-mono-label text-sm text-[#121215] placeholder:text-[#5A5852]/65 focus:border-[#1F44D8] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between">
                      <label
                        htmlFor="cc-exp"
                        className="block text-xs font-semibold text-[#121215]"
                      >
                        Expiration Date
                      </label>
                      <span id="exp-hint" className="font-mono-label text-[10px] text-[#5A5852]">
                        Format: MM/YY
                      </span>
                    </div>
                    <input
                      id="cc-exp"
                      name="cc-exp"
                      type="text"
                      inputMode="numeric"
                      autoComplete="cc-exp"
                      aria-describedby="exp-hint"
                      enterKeyHint="next"
                      maxLength={5}
                      required
                      value={ccExp}
                      onChange={(e) => setCcExp(formatExpiry(e.target.value))}
                      placeholder="09/29"
                      className="mt-2 w-full rounded-2xl border border-[#121215]/15 bg-[#F6F5F0] px-4 py-3 font-mono-label text-sm text-[#121215] placeholder:text-[#5A5852]/65 focus:border-[#1F44D8] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between">
                      <label
                        htmlFor="cc-csc"
                        className="block text-xs font-semibold text-[#121215]"
                      >
                        Security Code (CVC)
                      </label>
                      <span id="csc-hint" className="font-mono-label text-[10px] text-[#5A5852]">
                        3 or 4 digits
                      </span>
                    </div>
                    <input
                      id="cc-csc"
                      name="cc-csc"
                      type="text"
                      inputMode="numeric"
                      autoComplete="cc-csc"
                      aria-describedby="csc-hint"
                      enterKeyHint="done"
                      maxLength={4}
                      pattern="[0-9]{3,4}"
                      required
                      value={ccCsc}
                      onChange={(e) => setCcCsc(e.target.value.replace(/[^\d]/g, '').slice(0, 4))}
                      placeholder="842"
                      className="mt-2 w-full rounded-2xl border border-[#121215]/15 bg-[#F6F5F0] px-4 py-3 font-mono-label text-sm text-[#121215] placeholder:text-[#5A5852]/65 focus:border-[#1F44D8] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  data-agent="complete-order-submit"
                  className="mt-8 flex w-full items-center justify-center gap-2.5 rounded-full bg-[#1F44D8] px-8 py-4 text-sm font-bold text-white shadow-[0_12px_32px_rgba(31,68,216,0.28)] transition duration-200 hover:scale-[1.01] hover:bg-[#1836B2] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <LockKey weight="fill" className="h-4 w-4" />
                  <span>
                    {submitting
                      ? 'Registering Studio COA & Completing Order...'
                      : `Complete Collector Order · $${finalTotal.toLocaleString()}`}
                  </span>
                </button>
              </section>
            </div>

            {/* Right Sticky Order Summary */}
            <aside className="lg:col-span-5">
              <div className="sticky top-28 rounded-[32px] border border-[#121215]/10 bg-white p-6 shadow-[0_8px_30px_rgba(18,18,21,0.06)] sm:p-8">
                <h2 className="font-display text-2xl font-bold text-[#121215]">
                  Works in Your Crate ({cart.reduce((n, i) => n + i.quantity, 0)})
                </h2>

                <ul className="mt-5 divide-y divide-[#121215]/10">
                  {cart.map((item) => (
                    <li key={item.key} className="flex items-center justify-between gap-4 py-4">
                      <div className="flex items-center gap-3.5">
                        <img
                          src={item.product.image}
                          alt={item.product.title}
                          className="h-16 w-16 rounded-2xl object-cover"
                        />
                        <div>
                          <p className="font-display text-sm font-bold text-[#121215]">
                            {item.product.title}{' '}
                            <span className="font-mono-label text-xs text-[#5A5852]">
                              x{item.quantity}
                            </span>
                          </p>
                          <p className="text-xs text-[#5A5852]">
                            {item.editionLabel} · {item.frameLabel}
                          </p>
                          <p className="font-mono-label text-[10px] font-bold text-[#1F44D8]">
                            {item.product.coaCode}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono-label text-sm font-bold text-[#121215]">
                        ${(item.unitPrice * item.quantity).toLocaleString()}
                      </span>
                    </li>
                  ))}
                </ul>

                <dl className="mt-4 space-y-2.5 border-t border-[#121215]/10 pt-5 text-sm">
                  <div className="flex justify-between text-[#5A5852]">
                    <dt>Subtotal</dt>
                    <dd className="font-mono-label text-[#121215]">
                      ${subtotal.toLocaleString()}
                    </dd>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between font-medium text-[#1F44D8]">
                      <dt>Collector Privilege</dt>
                      <dd className="font-mono-label">-${discountAmount.toLocaleString()}</dd>
                    </div>
                  )}
                  <div className="flex justify-between text-[#5A5852]">
                    <dt>Insured Art Transit</dt>
                    <dd className="font-mono-label text-[#121215]">
                      {shippingCost === 0 ? 'FREE' : `$${shippingCost}`}
                    </dd>
                  </div>
                  <div className="flex justify-between border-t border-[#121215]/10 pt-4 text-lg font-bold text-[#121215]">
                    <dt>Total Due</dt>
                    <dd className="font-mono-label text-2xl text-[#1F44D8]">
                      ${finalTotal.toLocaleString()}
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </form>
        )}
      </div>
    </div>
  );
}
