import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Heart,
  ShoppingBagOpen,
  Sparkle,
  SealCheck,
  Cube,
  PaintBrushBroad,
  FrameCorners,
  Quotes,
  HandGrabbing,
} from '@phosphor-icons/react';
import Balatro from '../components/react-bits/Balatro';
import TiltedCard from '../components/react-bits/TiltedCard';
import StickerPeel from '../components/react-bits/StickerPeel';
import HoloCard from '../components/react-bits/HoloCard';
import CurvedLoop from '../components/react-bits/CurvedLoop';
import BounceCards from '../components/react-bits/BounceCards';
import Magnet from '../components/react-bits/Magnet';
import { VgpuArtstyleCanvas } from '../components/VgpuArtstyleCanvas';
import {
  ART_PRODUCTS,
  ARTSTYLE_COLLECTIONS,
  BACICH_STICKER_SVG,
  COLLECTOR_REVIEWS,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';

export function HomeView() {
  const {
    navigate,
    addToCart,
    wishlist,
    toggleWishlist,
    activeTransitionSlug,
    sfxBoop,
  } = useStore();
  const reduceMotion = useReducedMotion();
  const [activeStyleIndex, setActiveStyleIndex] = useState(0);
  const [selectedDeckIndex, setSelectedDeckIndex] = useState(0);
  const [isCompactDeck, setIsCompactDeck] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsCompactDeck(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const heroPiece = ART_PRODUCTS[0]; // Velvet Voltage No. 04
  const deckPieces = ART_PRODUCTS.slice(0, 5);
  const activeDeckPiece = deckPieces[selectedDeckIndex] ?? deckPieces[0];
  const activeCollection = ARTSTYLE_COLLECTIONS[activeStyleIndex];
  const featuredDrops = ART_PRODUCTS.filter((p) => p.featured).slice(0, 6);

  return (
    <div data-agent="home-page" className="relative">
      {/* =====================================================================
          SECTION 1: KINETIC FUNKY ARTIST HERO (Balatro Paint Shader + TiltedCard + StickerPeel)
         ===================================================================== */}
      <section
        data-agent="hero-section"
        className="relative flex min-h-[100dvh] w-full items-center overflow-hidden pt-24 pb-16"
      >
        {/* Full-bleed React Bits Balatro Paint Swirl Shader */}
        <div className="pointer-events-auto absolute inset-0 z-0 opacity-55">
          <Balatro
            color1="#1D4ED8"
            color2="#F24F1F"
            color3="#0A0A0C"
            swirl={1.35}
            speed={reduceMotion ? 0 : 0.65}
            contrast={3.1}
            mouseInteraction={!reduceMotion}
            clickSwirl={!reduceMotion}
          />
        </div>
        {/* Directional readability scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#0A0A0C] via-[#0A0A0C]/82 to-[#0A0A0C]/45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-40 bg-gradient-to-t from-[#0A0A0C] to-transparent"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-12 px-4 md:px-8 lg:grid-cols-12 lg:gap-8">
          {/* Left Asymmetric Hero Stack (Strictly 4 Text Elements: Eyebrow, H1, Subtext, CTAs) */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* 1. Eyebrow */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#131317]/90 px-4 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#C4F53A]" />
              <span className="font-mono-label text-[11px] tracking-[0.2em] text-[#F4F2EC]/90 uppercase">
                DROP 07 LIVE · DAVID BACICH STUDIO
              </span>
            </div>

            {/* 2. Headline (<= 2 lines, <= 6 words) */}
            <h1
              id="view-heading"
              tabIndex={-1}
              className="mt-6 font-display text-5xl leading-[0.94] font-extrabold tracking-[-0.04em] text-[#F4F2EC] focus:outline-none sm:text-7xl xl:text-[5.5rem]"
            >
              Raw Pigment.
              <br />
              <span className="text-[#C4F53A]">Loud Walls.</span>
            </h1>

            {/* 3. Subtext (<= 20 words) */}
            <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-[#F4F2EC]/80 sm:text-lg">
              David Bacich crafts funky neo-pop canvases, 3D shadow-box assemblages, and gold-leaf botanicals sold direct from his studio.
            </p>

            {/* 4. CTAs (1 Primary + 1 Secondary) */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Magnet padding={60} magnetStrength={3} disabled={!!reduceMotion}>
                <button
                  type="button"
                  data-agent="hero-shop-cta"
                  onClick={() => {
                    sfxBoop();
                    navigate({ name: 'shop', filterStyle: 'all' });
                  }}
                  className="group inline-flex items-center gap-3 rounded-full bg-[#C4F53A] py-3.5 pr-4 pl-7 text-sm font-bold text-[#0A0A0C] shadow-[0_12px_36px_rgba(196,245,58,0.28)] transition duration-200 hover:bg-[#d2ff59] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#C4F53A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0C] focus-visible:outline-none"
                >
                  <span>Collect Original Art</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0A0A0C] text-[#C4F53A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight weight="bold" className="h-4 w-4" />
                  </span>
                </button>
              </Magnet>

              <button
                type="button"
                data-agent="hero-artstyles-cta"
                onClick={() => {
                  sfxBoop();
                  document.getElementById('artstyles-stage')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="studio-glass rounded-full px-6 py-4 text-sm font-semibold text-[#F4F2EC] transition duration-200 hover:border-[#C4F53A]/50 hover:bg-[#1C1C22] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#C4F53A] focus-visible:outline-none"
              >
                Explore 4 Artstyles
              </button>
            </div>
          </motion.div>

          {/* Right Interactive Artwork Stage (TiltedCard + Peelable Holographic Studio Sticker) */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center justify-center lg:col-span-5"
          >
            <div className="relative w-full max-w-[440px]">
              <TiltedCard
                imageSrc={heroPiece.image}
                altText={`${heroPiece.title} impasto neo-pop acrylic canvas by David Bacich`}
                captionText="Click to inspect 1-of-1 Canvas"
                containerHeight="440px"
                containerWidth="100%"
                imageHeight="440px"
                imageWidth="100%"
                rotateAmplitude={reduceMotion ? 0 : 11}
                scaleOnHover={1.02}
                showTooltip={false}
                radius={32}
                glare={0.35}
                onClick={() => navigate({ name: 'product', slug: heroPiece.slug }, heroPiece.slug)}
                displayOverlayContent={true}
                overlayContent={
                  <div className="pointer-events-none flex h-full w-full flex-col justify-between p-5">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-[#0A0A0C]/85 px-3.5 py-1.5 font-mono-label text-[10px] font-bold tracking-[0.16em] text-[#C4F53A] uppercase backdrop-blur-md">
                        1-OF-1 ORIGINAL · {heroPiece.coaCode}
                      </span>
                    </div>

                    <div className="pointer-events-auto flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#0A0A0C]/85 p-4 backdrop-blur-xl">
                      <div>
                        <p className="font-display text-lg font-bold text-[#F4F2EC]">
                          {heroPiece.title}
                        </p>
                        <p className="font-mono-label text-xs text-[#9E9A91]">
                          {heroPiece.dimensions} · ${heroPiece.basePrice.toLocaleString()}
                        </p>
                      </div>
                      <button
                        type="button"
                        data-agent="hero-quick-add"
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(heroPiece, { frameId: 'obsidian-gallery' });
                        }}
                        className="flex h-11 shrink-0 items-center gap-2 rounded-full bg-[#C4F53A] px-4 text-xs font-bold text-[#0A0A0C] transition hover:bg-[#d2ff59] active:scale-[0.97]"
                      >
                        <ShoppingBagOpen weight="bold" className="h-4 w-4" />
                        <span>Collect</span>
                      </button>
                    </div>
                  </div>
                }
              />

              {/* Interactive Draggable & Peelable Collector Sticker (React Bits StickerPeel) */}
              <div
                title="Peel or drag this holographic studio sticker!"
                className="absolute -top-7 right-2 z-20 hidden sm:block"
              >
                <StickerPeel
                  imageSrc={BACICH_STICKER_SVG}
                  width={124}
                  rotate={14}
                  finish="holo"
                  peelBackHoverPct={28}
                  peelBackActivePct={46}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: INTERACTIVE STUDIO TAPE WAVE + BOUNCE-CARDS COLLECTOR DECK
         ===================================================================== */}
      <section
        aria-label="Interactive collector deck and studio tape"
        data-agent="studio-deck-band"
        className="relative overflow-hidden border-y border-white/12 bg-[#111116]"
      >
        {/* Ambient radial pigment wash behind the studio table */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_55%,rgba(196,245,58,0.09),transparent_48%),radial-gradient(circle_at_20%_30%,rgba(29,78,216,0.12),transparent_50%)]"
        />

        {/* Top Draggable Wave Ribbon (CurvedLoop without min-h-screen dead space!) */}
        <div className="relative border-b border-white/10 bg-[#0D0D11]/90 py-3 md:py-4">
          <div className="mx-auto mb-1 flex max-w-[1400px] items-center justify-between px-4 md:px-8">
            <span className="inline-flex items-center gap-1.5 font-mono-label text-[10px] tracking-[0.18em] text-[#9E9A91] uppercase">
              <HandGrabbing weight="duotone" className="h-3.5 w-3.5 text-[#C4F53A]" />
              DRAG RIBBON TO FLING · VELOCITY REACTIVE
            </span>
            <span className="hidden font-mono-label text-[10px] tracking-[0.18em] text-[#C4F53A] uppercase sm:inline">
              SYRACUSE / NYC ATELIER · ARCHIVAL GRADE
            </span>
          </div>

          <CurvedLoop
            marqueeText="BACICH ARTSTYLES · 1-OF-1 IMPASTO CANVASES · 3D SHADOW CRATES · 24K GOLD-LEAF BOTANICALS · SIGNED RISOGRAPHS"
            separator="✦"
            separatorColor="#C4F53A"
            shape="wave"
            curveAmount={68}
            speed={reduceMotion ? 0 : 1.5}
            scrollBoost={reduceMotion ? 0 : 1.35}
            edgeFade={0.14}
            interactive={!reduceMotion}
            pauseOnHover={true}
            color="#F4F2EC"
            fontSize={56}
            fontWeight={800}
            letterSpacing={1.5}
            className="font-display"
          />
        </div>

        {/* Interactive Collector Fan Deck + Spotlight Strip */}
        <div className="relative z-10 mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-4 py-14 md:px-8 md:py-20 lg:grid-cols-12">
          {/* Left Active Deck Piece Readout */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2">
              {deckPieces.map((piece, idx) => {
                const active = idx === selectedDeckIndex;
                return (
                  <button
                    key={piece.id}
                    type="button"
                    aria-label={`Spotlight ${piece.title}`}
                    onClick={() => {
                      sfxBoop();
                      setSelectedDeckIndex(idx);
                    }}
                    className={`h-8 min-w-8 rounded-full px-2.5 font-mono-label text-xs font-bold transition active:scale-95 ${
                      active
                        ? 'bg-[#C4F53A] text-[#0A0A0C]'
                        : 'border border-white/15 bg-[#18181F] text-[#9E9A91] hover:border-white/35 hover:text-[#F4F2EC]'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                );
              })}
              <span className="ml-2 font-mono-label text-[10px] tracking-[0.16em] text-[#9E9A91] uppercase">
                TAP FAN OR INDEX
              </span>
            </div>

            <div className="mt-5 rounded-[28px] border border-white/12 bg-[#16161D]/90 p-6 backdrop-blur-xl">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#C4F53A]/15 px-3 py-1 font-mono-label text-[10px] font-bold tracking-[0.15em] text-[#C4F53A] uppercase">
                  {activeDeckPiece.artstyleLabel} · {activeDeckPiece.medium}
                </span>
                <span className="font-mono-label text-[11px] text-[#9E9A91]">
                  {activeDeckPiece.coaCode}
                </span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#F4F2EC] sm:text-3xl">
                {activeDeckPiece.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#9E9A91]">
                {activeDeckPiece.subtitle}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                <div>
                  <span className="block font-mono-label text-[10px] text-[#9E9A91] uppercase">
                    {activeDeckPiece.isOneOfOne
                      ? '1-OF-1 ORIGINAL'
                      : `${activeDeckPiece.editionRemaining} OF ${activeDeckPiece.editionTotal} REMAINING`}
                  </span>
                  <span className="font-mono-label text-2xl font-bold text-[#F4F2EC]">
                    ${activeDeckPiece.basePrice.toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    data-agent="deck-quick-collect"
                    onClick={() => addToCart(activeDeckPiece)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C4F53A] px-5 py-2.5 text-xs font-bold text-[#0A0A0C] transition hover:bg-[#d2ff59] active:scale-[0.97]"
                  >
                    <ShoppingBagOpen weight="bold" className="h-4 w-4" />
                    <span>Collect</span>
                  </button>
                  <button
                    type="button"
                    data-agent="deck-inspect-piece"
                    onClick={() =>
                      navigate({ name: 'product', slug: activeDeckPiece.slug }, activeDeckPiece.slug)
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#1C1C24] px-4 py-2.5 text-xs font-semibold text-[#F4F2EC] transition hover:border-[#C4F53A] hover:text-[#C4F53A] active:scale-[0.97]"
                  >
                    <span>Frame &amp; Room View</span>
                    <ArrowUpRight weight="bold" className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Compact Studio Spec Pills */}
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-full border border-white/10 bg-[#0D0D11] px-3 py-1 font-mono-label text-[10px] text-[#F4F2EC]/75">
                ✦ 100+ YR LIGHTFAST PIGMENT
              </span>
              <span className="rounded-full border border-white/10 bg-[#0D0D11] px-3 py-1 font-mono-label text-[10px] text-[#F4F2EC]/75">
                ✦ SIGNED HOLO COA
              </span>
              <span className="rounded-full border border-white/10 bg-[#0D0D11] px-3 py-1 font-mono-label text-[10px] text-[#F4F2EC]/75">
                ✦ FREE WOOD CRATE $500+
              </span>
            </div>
          </div>

          {/* Right Interactive BounceCards 5-Piece Fan */}
          <div className="flex flex-col items-center justify-center lg:col-span-7">
            <BounceCards
              images={deckPieces.map((p) => ({ src: p.image, alt: p.title }))}
              containerWidth={isCompactDeck ? 336 : 640}
              containerHeight={isCompactDeck ? 236 : 330}
              cardSize={isCompactDeck ? 126 : 204}
              spread={isCompactDeck ? 48 : 96}
              arc={isCompactDeck ? 16 : 28}
              rotation={9}
              pushDistance={isCompactDeck ? 68 : 138}
              hoverScale={1.08}
              borderWidth={4}
              borderColor="#F4F2EC"
              radius={24}
              enableHover={!reduceMotion}
              onCardClick={(idx) => {
                sfxBoop();
                if (idx === selectedDeckIndex) {
                  const chosen = deckPieces[idx];
                  if (chosen) navigate({ name: 'product', slug: chosen.slug }, chosen.slug);
                } else {
                  setSelectedDeckIndex(idx);
                }
              }}
            />
            <p className="mt-3 font-mono-label text-[10px] tracking-[0.18em] text-[#9E9A91] uppercase">
              HOVER TO SPREAD DECK · CLICK TO SPOTLIGHT · CLICK AGAIN TO OPEN
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: INTERACTIVE 4 ARTSTYLES VGPU SHADER STAGE
         ===================================================================== */}
      <section
        id="artstyles-stage"
        data-agent="artstyles-showcase"
        className="relative py-24 md:py-32"
      >
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-4xl leading-none font-extrabold tracking-tight text-[#F4F2EC] md:text-6xl">
                Four Signature Worlds.
              </h2>
              <p className="mt-4 max-w-[54ch] text-base text-[#9E9A91]">
                Switch between David Bacich&apos;s four distinct studio practices. Each series carries its own physical medium, pigment recipe, and collector edition format.
              </p>
            </div>

            {/* Interactive Artstyle Pill Tabs */}
            <div
              role="tablist"
              aria-label="Select a Bacich Artstyle"
              className="flex flex-wrap gap-2"
            >
              {ARTSTYLE_COLLECTIONS.map((style, idx) => {
                const active = idx === activeStyleIndex;
                return (
                  <button
                    key={style.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    data-agent={`artstyle-tab-${style.id}`}
                    onClick={() => {
                      sfxBoop();
                      setActiveStyleIndex(idx);
                    }}
                    className={`rounded-full px-5 py-2.5 text-xs font-bold tracking-wide uppercase transition duration-200 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#C4F53A] focus-visible:outline-none ${
                      active
                        ? 'bg-[#C4F53A] text-[#0A0A0C] shadow-[0_8px_24px_rgba(196,245,58,0.25)]'
                        : 'border border-white/15 bg-[#131317] text-[#F4F2EC]/80 hover:border-white/35 hover:text-[#F4F2EC]'
                    }`}
                  >
                    <span className="font-mono-label mr-1.5 opacity-70">{style.index}</span>
                    {style.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live VGPU WebGPU Stage Card */}
          <div className="relative mt-10 overflow-hidden rounded-[36px] border border-white/15 bg-[#131317] shadow-2xl">
            <div className="absolute inset-0 z-0">
              <VgpuArtstyleCanvas
                modeIndex={activeCollection.modeIndex}
                palette={activeCollection.palette}
              />
            </div>

            <div className="relative z-10 grid grid-cols-1 items-center gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:p-14">
              {/* Left Series Story */}
              <div className="rounded-3xl border border-white/12 bg-[#0A0A0C]/82 p-6 backdrop-blur-xl sm:p-8 lg:col-span-7">
                <div className="flex items-center gap-3">
                  <span className="font-mono-label rounded-full bg-[#C4F53A] px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-[#0A0A0C] uppercase">
                    SERIES {activeCollection.index}
                  </span>
                  <span className="font-mono-label text-xs tracking-[0.16em] text-[#F4F2EC]/70 uppercase">
                    {activeCollection.badgeText}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-[#F4F2EC] sm:text-5xl">
                  {activeCollection.name}
                </h3>
                <p className="mt-2 font-display text-lg font-medium text-[#C4F53A]">
                  {activeCollection.tagline}
                </p>
                <p className="mt-4 max-w-[56ch] text-sm leading-relaxed text-[#F4F2EC]/80 sm:text-base">
                  {activeCollection.description}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {activeCollection.signatureTraits.map((trait) => (
                    <li
                      key={trait}
                      className="rounded-full border border-white/15 bg-[#131317] px-3.5 py-1.5 font-mono-label text-[11px] text-[#F4F2EC]/85"
                    >
                      ✦ {trait}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    data-agent="shop-active-artstyle"
                    onClick={() => {
                      sfxBoop();
                      navigate({ name: 'shop', filterStyle: activeCollection.id });
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C4F53A] px-6 py-3.5 text-sm font-bold text-[#0A0A0C] transition hover:bg-[#d2ff59] active:scale-[0.98]"
                  >
                    <span>Shop {activeCollection.name}</span>
                    <ArrowUpRight weight="bold" className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Right Holographic / Framed Artwork Preview */}
              <div className="flex flex-col items-center justify-center lg:col-span-5">
                <HoloCard
                  image={activeCollection.heroImage}
                  alt={`${activeCollection.name} flagship artwork`}
                  width={340}
                  radius={28}
                  intensity={0.75}
                  glare={0.45}
                  edgeSparkle={0.65}
                />
                <p className="mt-3 rounded-full bg-[#0A0A0C]/75 px-3.5 py-1 font-mono-label text-[10px] tracking-[0.18em] text-[#F4F2EC]/75 uppercase backdrop-blur-md">
                  TILT FOIL COLLECTOR PREVIEW
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: ASYMMETRIC BENTO COLLECTOR DROP GRID (Inline Quick-Shop)
         ===================================================================== */}
      <section
        id="featured-drops"
        data-agent="featured-drops-section"
        className="relative py-20 md:py-28"
      >
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-label text-xs tracking-[0.2em] text-[#C4F53A] uppercase">
                COLLECTOR STOREFRONT · DROP 07
              </p>
              <h2 className="mt-3 font-display text-4xl leading-none font-extrabold tracking-tight text-[#F4F2EC] md:text-6xl">
                Available Studio Works.
              </h2>
            </div>
            <button
              type="button"
              data-agent="view-full-catalog-cta"
              onClick={() => {
                sfxBoop();
                navigate({ name: 'shop', filterStyle: 'all' });
              }}
              className="inline-flex items-center gap-2 self-start rounded-full border border-white/20 bg-[#131317] px-6 py-3 text-sm font-semibold text-[#F4F2EC] transition hover:border-[#C4F53A] hover:text-[#C4F53A] active:scale-[0.98] sm:self-auto"
            >
              <span>Open Full Filterable Catalog ({ART_PRODUCTS.length})</span>
              <ArrowUpRight weight="bold" className="h-4 w-4" />
            </button>
          </div>

          {/* Asymmetric Bento Rhythm: 7 / 5 / 5 / 7 / 6 / 6 */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {featuredDrops.map((art, index) => {
              const spanClass =
                index === 0
                  ? 'lg:col-span-7'
                  : index === 1
                  ? 'lg:col-span-5'
                  : index === 2
                  ? 'lg:col-span-5'
                  : index === 3
                  ? 'lg:col-span-7'
                  : 'lg:col-span-6';
              const isSaved = wishlist.includes(art.id);
              const isTransitioning = activeTransitionSlug === art.slug;

              return (
                <article
                  key={art.id}
                  data-agent={`featured-card-${art.slug}`}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-[32px] border border-white/12 bg-[#131317] p-4 transition duration-300 hover:border-[#C4F53A]/45 hover:bg-[#17171D] sm:p-6 ${spanClass}`}
                >
                  <div className="relative aspect-[16/11] w-full overflow-hidden rounded-3xl bg-[#0A0A0C]">
                    <button
                      type="button"
                      onClick={() => navigate({ name: 'product', slug: art.slug }, art.slug)}
                      className="block h-full w-full text-left focus-visible:ring-2 focus-visible:ring-[#C4F53A] focus-visible:outline-none"
                    >
                      <img
                        src={art.image}
                        alt={`${art.title} (${art.medium}) by David Bacich`}
                        style={
                          isTransitioning
                            ? ({ viewTransitionName: 'active-artwork' } as React.CSSProperties)
                            : undefined
                        }
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    </button>

                    {/* Top Floating Pills */}
                    <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#0A0A0C]/85 px-3 py-1 font-mono-label text-[10px] font-bold tracking-[0.14em] text-[#F4F2EC] uppercase backdrop-blur-md">
                        {art.isOneOfOne
                          ? '1-OF-1 ORIGINAL'
                          : `${art.editionRemaining} OF ${art.editionTotal} LEFT`}
                      </span>

                      <button
                        type="button"
                        aria-label={isSaved ? `Remove ${art.title} from wishlist` : `Save ${art.title}`}
                        onClick={() => toggleWishlist(art.id)}
                        className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#0A0A0C]/85 text-[#F4F2EC] backdrop-blur-md transition hover:scale-105 hover:text-[#C4F53A] active:scale-95"
                      >
                        <Heart
                          weight={isSaved ? 'fill' : 'bold'}
                          className={`h-4 w-4 ${isSaved ? 'text-[#C4F53A]' : ''}`}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Card Info & Instant Actions */}
                  <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div className="min-w-0">
                      <p className="font-mono-label text-[11px] tracking-[0.16em] text-[#C4F53A] uppercase">
                        {art.artstyleLabel} · {art.medium}
                      </p>
                      <button
                        type="button"
                        onClick={() => navigate({ name: 'product', slug: art.slug }, art.slug)}
                        className="mt-1 block text-left font-display text-2xl font-bold tracking-tight text-[#F4F2EC] transition hover:text-[#C4F53A]"
                      >
                        {art.title}
                      </button>
                      <p className="mt-1 text-sm text-[#9E9A91]">{art.dimensions}</p>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <span className="font-mono-label text-xl font-bold text-[#F4F2EC]">
                        ${art.basePrice.toLocaleString()}
                      </span>
                      <button
                        type="button"
                        data-agent={`quick-add-${art.slug}`}
                        onClick={() => addToCart(art)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#C4F53A] px-5 py-3 text-xs font-bold text-[#0A0A0C] transition duration-200 hover:bg-[#d2ff59] active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-[#C4F53A] focus-visible:outline-none"
                      >
                        <ShoppingBagOpen weight="bold" className="h-4 w-4" />
                        <span>Add to Bag</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: ROUNDED SHEET STUDIO CRAFT & COLLECTOR PROOF
         ===================================================================== */}
      <section
        data-agent="studio-craft-section"
        className="relative rounded-t-[48px] border-t border-white/15 bg-[#131317] py-24 md:py-32"
      >
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          {/* 4-Pillar Craft Matrix */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-3xl border border-white/10 bg-[#1C1C22] p-6">
              <PaintBrushBroad weight="duotone" className="h-8 w-8 text-[#C4F53A]" />
              <h3 className="mt-4 font-display text-xl font-bold text-[#F4F2EC]">
                Heavy-Body Pigments
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9E9A91]">
                Pure lightfast acrylics, sumi ink, and genuine 24k gold leaf rated for 100+ years without fade.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#1C1C22] p-6">
              <FrameCorners weight="duotone" className="h-8 w-8 text-[#C4F53A]" />
              <h3 className="mt-4 font-display text-xl font-bold text-[#F4F2EC]">
                Custom Milled Frames
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9E9A91]">
                Choose unframed studio sheets, solid ash obsidian frames, kiln maple floats, or edge-lit collector boxes.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#1C1C22] p-6">
              <Cube weight="duotone" className="h-8 w-8 text-[#C4F53A]" />
              <h3 className="mt-4 font-display text-xl font-bold text-[#F4F2EC]">
                Insured Wood Crates
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9E9A91]">
                Originals and assemblages travel in foam-suspended timber art crates with complimentary insurance over $500.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#1C1C22] p-6">
              <SealCheck weight="duotone" className="h-8 w-8 text-[#C4F53A]" />
              <h3 className="mt-4 font-display text-xl font-bold text-[#F4F2EC]">
                Signed Holo COA
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9E9A91]">
                Every order carries a numbered holographic Certificate of Authenticity hand-signed by David Bacich.
              </p>
            </div>
          </div>

          {/* Collector Voices (<= 3 lines per quote, zero em-dashes) */}
          <div className="mt-20">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#F4F2EC] md:text-5xl">
              Hanging in Loud Homes Worldwide.
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {COLLECTOR_REVIEWS.map((rev) => (
                <blockquote
                  key={rev.author}
                  className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0A0A0C] p-7"
                >
                  <div>
                    <Quotes weight="fill" className="h-7 w-7 text-[#C4F53A]" />
                    <p className="mt-4 text-sm leading-relaxed text-[#F4F2EC]/90">
                      &ldquo;{rev.quote}&rdquo;
                    </p>
                  </div>
                  <footer className="mt-6 border-t border-white/10 pt-4">
                    <p className="font-display text-base font-bold text-[#F4F2EC]">
                      {rev.author}
                    </p>
                    <p className="font-mono-label text-[11px] text-[#9E9A91]">
                      {rev.role} · {rev.piece}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>

          {/* Inside The Studio Workbench Split Banner */}
          <div className="mt-20 grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[36px] border border-white/15 bg-[#0A0A0C] p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-white/10">
                <img
                  src="/artworks/artist-studio.jpg"
                  alt="David Bacich studio workbench with palette knives, raw cotton canvases, and electric neon pigments"
                  className="aspect-[16/11] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 lg:pl-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C4F53A]/35 bg-[#C4F53A]/10 px-3.5 py-1 font-mono-label text-[11px] font-bold text-[#C4F53A]">
                <Sparkle weight="fill" className="h-3.5 w-3.5" />
                BESPOKE WALLS &amp; COLLECTOR STORE
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#F4F2EC] sm:text-5xl">
                Ready to electrify your space?
              </h2>
              <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-[#9E9A91]">
                Browse all 8 Drop 07 editions in the full shop, customize museum framing on any product page, or head straight to collector checkout.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  data-agent="bottom-enter-shop"
                  onClick={() => {
                    sfxBoop();
                    navigate({ name: 'shop', filterStyle: 'all' });
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#C4F53A] px-7 py-4 text-sm font-bold text-[#0A0A0C] transition hover:bg-[#d2ff59] active:scale-[0.98]"
                >
                  <span>Enter Full Art Shop</span>
                  <ArrowUpRight weight="bold" className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    sfxBoop();
                    navigate({ name: 'product', slug: 'thinking-outside-crate-09' }, 'thinking-outside-crate-09');
                  }}
                  className="rounded-full border border-white/20 bg-[#131317] px-6 py-4 text-sm font-semibold text-[#F4F2EC] transition hover:border-white/40 active:scale-[0.98]"
                >
                  Inspect 3D Crate IX
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
