import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ShoppingBagOpen,
  Lightning,
  Heart,
  SealCheck,
  Truck,
  FrameCorners,
  Cube,
  Sparkle,
  Check,
} from '@phosphor-icons/react';
import HoloCard from '../components/react-bits/HoloCard';
import {
  ART_PRODUCTS,
  EDITION_OPTIONS,
  FRAME_OPTIONS,
} from '../data/catalog';
import { computeUnitPrice, useStore } from '../context/StoreContext';

type PreviewMode = 'studio' | 'room' | 'holo';

export function ProductDetailView({ slug }: { slug: string }) {
  const {
    navigate,
    addToCart,
    buyNow,
    wishlist,
    toggleWishlist,
    sfxBoop,
  } = useStore();

  const product = useMemo(
    () => ART_PRODUCTS.find((p) => p.slug === slug) ?? ART_PRODUCTS[0],
    [slug]
  );

  const [editionId, setEditionId] = useState<'normal' | 'original'>('normal');
  const [frameId, setFrameId] = useState<string>('unframed');
  const [quantity, setQuantity] = useState<number>(1);
  const [previewMode, setPreviewMode] = useState<PreviewMode>('studio');

  useEffect(() => {
    setEditionId('normal');
    setFrameId('unframed');
    setQuantity(1);
    setPreviewMode('studio');
  }, [product.id]);

  const selectedFrame = FRAME_OPTIONS.find((f) => f.id === frameId) ?? FRAME_OPTIONS[0];
  const pricing = computeUnitPrice(product, editionId, frameId);
  const isSaved = wishlist.includes(product.id);
  const showEditionSelector = true;
  const showFrameSelector = true;

  const relatedWorks = useMemo(
    () => ART_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3),
    [product.id]
  );

  return (
    <div data-agent="product-detail-page" className="min-h-[100dvh] bg-[#F6F5F0] pt-28 pb-24 text-[#121215]">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        {/* Breadcrumb Back Navigation */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            data-agent="back-to-shop"
            onClick={() => {
              sfxBoop();
              navigate({ name: 'shop', filterStyle: 'all' });
            }}
            className="inline-flex items-center gap-2 rounded-full border border-[#121215]/12 bg-white px-4 py-2 text-xs font-semibold text-[#121215]/85 shadow-xs transition hover:border-[#1F44D8] hover:text-[#1F44D8] active:scale-[0.98]"
          >
            <ArrowLeft weight="bold" className="h-4 w-4" />
            <span>Back to Studio Shop</span>
          </button>

          <span className="font-mono-label text-xs text-[#5A5852]">
            PROVENANCE ID: <strong className="text-[#1F44D8]">{product.coaCode}</strong>
          </span>
        </div>

        {/* All 8 Artworks Quick Switcher Strip */}
        <section
          aria-label="Switch between all 8 Bacich artworks"
          data-agent="pdp-artwork-switcher"
          className="mb-8 rounded-3xl border border-[#121215]/10 bg-white p-3 shadow-xs"
        >
          <div className="mb-2.5 flex items-center justify-between px-2">
            <span className="font-mono-label text-[10px] font-bold tracking-[0.18em] text-[#1F44D8] uppercase">
              SELECT ARTWORK ({ART_PRODUCTS.length} WORKS · NORMAL $65 / ORIGINAL $150)
            </span>
            <span className="hidden font-mono-label text-[10px] text-[#5A5852] uppercase sm:inline">
              CLICK ANY PIECE TO INSPECT &amp; CUSTOMIZE
            </span>
          </div>
          <div className="flex gap-2.5 overflow-x-auto pb-1">
            {ART_PRODUCTS.map((item, idx) => {
              const isActive = item.id === product.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-agent={`pdp-switch-${item.slug}`}
                  onClick={() => {
                    if (isActive) return;
                    sfxBoop();
                    navigate({ name: 'product', slug: item.slug });
                  }}
                  className={`flex shrink-0 items-center gap-3 rounded-2xl border p-2 pr-4 text-left transition active:scale-[0.98] ${
                    isActive
                      ? 'border-[#1F44D8] bg-[#1F44D8]/8 shadow-xs'
                      : 'border-[#121215]/10 bg-[#F6F5F0] hover:border-[#121215]/30 hover:bg-white'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-12 w-12 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0">
                    <span className="block font-mono-label text-[10px] font-bold text-[#1F44D8]">
                      0{idx + 1} · ${item.basePrice} / ${item.originalPrice}
                    </span>
                    <span className="block max-w-[140px] truncate font-display text-xs font-bold text-[#121215]">
                      {item.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Main 2-Column Product Showcase */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Interactive Visualizer Stage */}
          <div className="lg:col-span-7">
            <div className="sticky top-28">
              {/* Preview Mode Tabs */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div
                  role="tablist"
                  aria-label="Artwork inspection mode"
                  className="inline-flex rounded-full border border-[#121215]/12 bg-white p-1 shadow-xs"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={previewMode === 'studio'}
                    onClick={() => {
                      sfxBoop();
                      setPreviewMode('studio');
                    }}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                      previewMode === 'studio'
                        ? 'bg-[#1F44D8] text-white'
                        : 'text-[#121215]/75 hover:text-[#121215]'
                    }`}
                  >
                    Studio Frame View
                  </button>
                  <button
                    type="button"
                    role="tab"
                    data-agent="room-wall-visualizer-tab"
                    aria-selected={previewMode === 'room'}
                    onClick={() => {
                      sfxBoop();
                      setPreviewMode('room');
                    }}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                      previewMode === 'room'
                        ? 'bg-[#1F44D8] text-white'
                        : 'text-[#121215]/75 hover:text-[#121215]'
                    }`}
                  >
                    In-Room Scale
                  </button>
                  <button
                    type="button"
                    role="tab"
                    data-agent="holo-foil-tab"
                    aria-selected={previewMode === 'holo'}
                    onClick={() => {
                      sfxBoop();
                      setPreviewMode('holo');
                    }}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                      previewMode === 'holo'
                        ? 'bg-[#1F44D8] text-white'
                        : 'text-[#121215]/75 hover:text-[#121215]'
                    }`}
                  >
                    3D Foil Tilt
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#121215]/12 bg-white px-4 py-2 text-xs font-semibold text-[#121215] shadow-xs transition hover:border-[#1F44D8]"
                >
                  <Heart
                    weight={isSaved ? 'fill' : 'bold'}
                    className={`h-4 w-4 ${isSaved ? 'text-[#1F44D8]' : ''}`}
                  />
                  <span>{isSaved ? 'Saved' : 'Save Piece'}</span>
                </button>
              </div>

              {/* Stage Canvas */}
              <div className="relative flex min-h-[460px] items-center justify-center overflow-hidden rounded-[36px] border border-[#121215]/10 bg-white p-6 shadow-[0_8px_32px_rgba(18,18,21,0.06)] sm:min-h-[560px] sm:p-10">
                {previewMode === 'studio' && (
                  <div
                    className={`transition-all duration-300 ${
                      showFrameSelector ? selectedFrame.borderClass : ''
                    } ${showFrameSelector ? selectedFrame.matClass : ''} rounded-xl`}
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      style={{ viewTransitionName: 'active-artwork' } as React.CSSProperties}
                      className="max-h-[440px] w-auto rounded-lg object-contain"
                    />
                  </div>
                )}

                {previewMode === 'room' && (
                  <div className="relative flex h-[480px] w-full flex-col items-center justify-between overflow-hidden rounded-3xl bg-gradient-to-b from-[#F1EFE8] via-[#EAE7DE] to-[#DFDDD2] p-8">
                    {/* Sunlit Soho loft gallery skylight wash */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(255,255,255,0.85),transparent_65%)]"
                    />
                    <div className="relative z-10 mt-2 flex flex-col items-center">
                      <div
                        className={`transition-all duration-300 ${
                          showFrameSelector ? selectedFrame.borderClass : ''
                        } ${showFrameSelector ? selectedFrame.matClass : ''}`}
                      >
                        <img
                          src={product.image}
                          alt={`${product.title} hung in collector living space`}
                          className="h-52 w-52 object-cover shadow-xl sm:h-60 sm:w-60"
                        />
                      </div>
                      <span className="mt-3 rounded-full border border-[#121215]/10 bg-white/90 px-3 py-1 font-mono-label text-[10px] font-bold text-[#1F44D8] shadow-xs">
                        {pricing.dimensions} · EYE-LEVEL 57 INCH GALLERY HANG
                      </span>
                    </div>

                    {/* Warm Oak Mid-Century Credenza Silhouette */}
                    <div className="relative z-10 flex w-full max-w-md flex-col items-center">
                      <div className="h-12 w-full rounded-t-xl border-x border-t border-[#121215]/15 bg-[#C59B6D] shadow-lg" />
                      <div className="flex w-4/5 justify-between">
                        <span className="h-5 w-2 bg-[#8C6843]" />
                        <span className="h-5 w-2 bg-[#8C6843]" />
                      </div>
                    </div>
                  </div>
                )}

                {previewMode === 'holo' && (
                  <div className="flex flex-col items-center justify-center py-4">
                    <HoloCard
                      image={product.image}
                      alt={`${product.title} interactive holographic preview`}
                      width={360}
                      radius={24}
                      intensity={0.8}
                      glare={0.48}
                      edgeSparkle={0.7}
                    />
                    <p className="mt-4 font-mono-label text-[11px] tracking-[0.16em] text-[#5A5852] uppercase">
                      MOVE POINTER TO INSPECT FOIL &amp; GLAZE SHEEN
                    </p>
                  </div>
                )}
              </div>

              {/* Studio Provenance & Materials Strip Below Stage */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {product.materials.map((mat) => (
                  <div
                    key={mat}
                    className="flex items-start gap-2.5 rounded-2xl border border-[#121215]/10 bg-white p-4 shadow-xs"
                  >
                    <Sparkle weight="fill" className="mt-0.5 h-4 w-4 shrink-0 text-[#1F44D8]" />
                    <span className="text-xs leading-relaxed text-[#121215]/85">{mat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Configuration & Purchase Column */}
          <div className="lg:col-span-5">
            <div className="rounded-[36px] border border-[#121215]/10 bg-white p-6 shadow-[0_8px_32px_rgba(18,18,21,0.06)] sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#1F44D8]/10 px-3 py-1 font-mono-label text-[10px] font-bold tracking-[0.16em] text-[#1F44D8] uppercase">
                  {product.artstyleLabel}
                </span>
                <span className="rounded-full border border-[#121215]/12 bg-[#F6F5F0] px-3 py-1 font-mono-label text-[10px] text-[#121215]/80 uppercase">
                  {product.isOneOfOne
                    ? '1-OF-1 STUDIO ORIGINAL'
                    : `${product.editionRemaining} OF ${product.editionTotal} AVAILABLE`}
                </span>
              </div>

              <h1
                id="view-heading"
                tabIndex={-1}
                className="mt-4 font-display text-3xl leading-tight font-extrabold tracking-tight text-[#121215] focus:outline-none sm:text-4xl"
              >
                {product.title}
              </h1>
              <p className="mt-2 text-sm text-[#5A5852]">{product.subtitle}</p>

              {/* Live Price Display */}
              <div className="mt-6 flex items-baseline justify-between border-y border-[#121215]/10 py-5">
                <div>
                  <span className="font-mono-label text-3xl font-bold text-[#1F44D8]">
                    ${(pricing.unitPrice * quantity).toLocaleString()}
                  </span>
                  <span className="ml-2 font-mono-label text-xs text-[#5A5852]">
                    USD · {pricing.dimensions}
                  </span>
                </div>
                <span className="font-mono-label text-xs font-bold text-[#121215]/75">
                  {pricing.unitPrice >= 150 ? 'FREE STUDIO SHIPPING' : 'INSURED ARCHIVAL MAILER'}
                </span>
              </div>

              {/* Artist Story */}
              <div className="mt-6">
                <h2 className="font-mono-label text-[11px] tracking-[0.18em] text-[#5A5852] uppercase">
                  Artist Studio Note
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#121215]/85">
                  {product.story}
                </p>
              </div>

              {/* Picture Type Selector (Normal $65 vs Original $150) */}
              {showEditionSelector && (
                <div className="mt-7">
                  <h2 className="font-mono-label text-[11px] tracking-[0.18em] text-[#5A5852] uppercase">
                    1. Select Picture Type
                  </h2>
                  <div className="mt-3 space-y-2.5">
                    {EDITION_OPTIONS.map((opt) => {
                      const active = editionId === opt.id;
                      const optPrice = opt.fixedPrice;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          data-agent={`edition-option-${opt.id}`}
                          onClick={() => {
                            sfxBoop();
                            setEditionId(opt.id);
                            if (opt.id === 'original') setQuantity(1);
                          }}
                          className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition active:scale-[0.99] ${
                            active
                              ? 'border-[#1F44D8] bg-[#1F44D8]/8'
                              : 'border-[#121215]/12 bg-[#F6F5F0] hover:border-[#121215]/30'
                          }`}
                        >
                          <div>
                            <p className="font-display text-sm font-bold text-[#121215]">
                              {opt.label} · {opt.dimensions}
                            </p>
                            <p className="mt-0.5 text-xs text-[#5A5852]">{opt.note}</p>
                          </div>
                          <span className="font-mono-label text-sm font-bold text-[#1F44D8]">
                            ${optPrice.toLocaleString()}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Custom Framing Selector */}
              {showFrameSelector && (
                <div className="mt-7">
                  <div className="flex items-center justify-between">
                    <h2 className="font-mono-label text-[11px] tracking-[0.18em] text-[#5A5852] uppercase">
                      {showEditionSelector ? '2. Select Museum Framing' : 'Select Studio Framing'}
                    </h2>
                    <span className="flex items-center gap-1 text-xs font-semibold text-[#1F44D8]">
                      <FrameCorners weight="bold" className="h-3.5 w-3.5" />
                      Live preview active
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {FRAME_OPTIONS.map((frame) => {
                      const active = frameId === frame.id;
                      return (
                        <button
                          key={frame.id}
                          type="button"
                          data-agent={`frame-option-${frame.id}`}
                          onClick={() => {
                            sfxBoop();
                            setFrameId(frame.id);
                            if (previewMode === 'holo') setPreviewMode('studio');
                          }}
                          className={`flex flex-col justify-between rounded-2xl border p-3.5 text-left transition active:scale-[0.99] ${
                            active
                              ? 'border-[#1F44D8] bg-[#1F44D8]/8'
                              : 'border-[#121215]/12 bg-[#F6F5F0] hover:border-[#121215]/30'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-xs font-bold text-[#121215]">
                              {frame.label}
                            </span>
                            {active && <Check weight="bold" className="h-3.5 w-3.5 text-[#1F44D8]" />}
                          </div>
                          <p className="mt-1 text-[11px] leading-snug text-[#5A5852]">
                            {frame.description}
                          </p>
                          <span className="mt-2 font-mono-label text-xs font-bold text-[#1F44D8]">
                            {frame.priceDelta === 0 ? 'Included' : `+$${frame.priceDelta}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Quantity + Primary Purchase CTAs */}
              <div className="mt-8 space-y-3">
                {!product.isOneOfOne && (
                  <div className="flex items-center justify-between rounded-2xl border border-[#121215]/12 bg-[#F6F5F0] px-4 py-2.5">
                    <span className="text-xs font-semibold text-[#121215]">Edition Quantity</span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-sm font-bold shadow-2xs hover:bg-[#121215]/5"
                      >
                        -
                      </button>
                      <span className="font-mono-label w-6 text-center text-sm font-bold">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setQuantity((q) => Math.min(product.editionRemaining, q + 1))
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-sm font-bold shadow-2xs hover:bg-[#121215]/5"
                      >
                        +
                      </button>
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  data-agent="pdp-add-to-bag"
                  onClick={() =>
                    addToCart(product, { editionId, frameId, quantity, openDrawer: true })
                  }
                  className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#1F44D8] px-6 py-4 text-sm font-bold text-white shadow-[0_12px_32px_rgba(31,68,216,0.28)] transition duration-200 hover:scale-[1.01] hover:bg-[#1836B2] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#1F44D8] focus-visible:outline-none"
                >
                  <ShoppingBagOpen weight="bold" className="h-5 w-5" />
                  <span>
                    Add to Collector Bag · ${(pricing.unitPrice * quantity).toLocaleString()}
                  </span>
                </button>

                <button
                  type="button"
                  data-agent="pdp-buy-now"
                  onClick={() => buyNow(product, { editionId, frameId, quantity })}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-[#121215]/15 bg-[#F6F5F0] px-6 py-3.5 text-sm font-bold text-[#121215] transition duration-200 hover:border-[#1F44D8] hover:text-[#1F44D8] active:scale-[0.98]"
                >
                  <Lightning weight="fill" className="h-4 w-4 text-[#1F44D8]" />
                  <span>Acquire Instantly (Express Checkout)</span>
                </button>
              </div>

              {/* Collector Guarantees */}
              <div className="mt-6 space-y-2.5 border-t border-[#121215]/10 pt-5 text-xs text-[#5A5852]">
                <div className="flex items-center gap-2.5">
                  <SealCheck weight="fill" className="h-4 w-4 shrink-0 text-[#1F44D8]" />
                  <span>Hand-signed Holographic Certificate of Authenticity ({product.coaCode})</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Truck weight="fill" className="h-4 w-4 shrink-0 text-[#1F44D8]" />
                  <span>Dispatched from Syracuse / NYC Atelier within 4 business days</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Cube weight="fill" className="h-4 w-4 shrink-0 text-[#1F44D8]" />
                  <span>14-day collector inspection window &amp; full transit damage coverage</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Studio Works */}
        <section className="mt-24 border-t border-[#121215]/10 pt-16">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#121215]">
            Pair With Companion Works.
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedWorks.map((rel) => (
              <article
                key={rel.id}
                className="group rounded-[28px] border border-[#121215]/10 bg-white p-4 shadow-xs transition hover:border-[#1F44D8]/40"
              >
                <button
                  type="button"
                  onClick={() => navigate({ name: 'product', slug: rel.slug }, rel.slug)}
                  className="block w-full text-left"
                >
                  <div className="aspect-square overflow-hidden rounded-2xl bg-[#ECEAE2]">
                    <img
                      src={rel.image}
                      alt={rel.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-4 font-mono-label text-[10px] font-bold tracking-[0.16em] text-[#1F44D8] uppercase">
                    {rel.artstyleLabel}
                  </p>
                  <div className="mt-1 flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-[#121215]">
                      {rel.title}
                    </h3>
                    <span className="font-mono-label text-sm font-bold text-[#121215]">
                      ${rel.basePrice.toLocaleString()}
                    </span>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
