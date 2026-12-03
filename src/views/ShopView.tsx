import { useEffect, useMemo, useState } from 'react';
import {
  MagnifyingGlass,
  Heart,
  ShoppingBagOpen,
  SlidersHorizontal,
  Sparkle,
  ArrowUpRight,
} from '@phosphor-icons/react';
import {
  ART_PRODUCTS,
  ARTSTYLE_COLLECTIONS,
  type ArtProduct,
  type ArtstyleId,
} from '../data/catalog';
import { VariantToggle, type PictureVariant } from '../components/VariantToggle';
import { useStore } from '../context/StoreContext';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'scarcity';

export function ShopView({ initialStyle = 'all' }: { initialStyle?: ArtstyleId | 'all' }) {
  const {
    navigate,
    addToCart,
    wishlist,
    toggleWishlist,
    activeTransitionSlug,
    sfxBoop,
  } = useStore();

  const [selectedStyle, setSelectedStyle] = useState<ArtstyleId | 'all'>(initialStyle);
  const [selectedMedium, setSelectedMedium] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedOnly, setSavedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [cardVariants, setCardVariants] = useState<Record<string, PictureVariant>>({});

  const getVariant = (id: string): PictureVariant => cardVariants[id] ?? 'normal';
  const setVariant = (id: string, next: PictureVariant) => {
    sfxBoop();
    setCardVariants((prev) => ({ ...prev, [id]: next }));
  };

  useEffect(() => {
    setSelectedStyle(initialStyle);
  }, [initialStyle]);

  const mediums = ['All', 'Watercolor & Ink', 'Urban Watercolor', 'Notebook Sketch', 'Botanical Wash'];

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = ART_PRODUCTS.filter((item) => {
      if (selectedStyle !== 'all' && item.artstyle !== selectedStyle) return false;
      if (selectedMedium !== 'All' && item.medium !== selectedMedium) return false;
      if (savedOnly && !wishlist.includes(item.id)) return false;
      if (
        q &&
        !item.title.toLowerCase().includes(q) &&
        !item.subtitle.toLowerCase().includes(q) &&
        !item.artstyleLabel.toLowerCase().includes(q) &&
        !item.medium.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.basePrice - b.basePrice);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.basePrice - a.basePrice);
    else if (sortBy === 'scarcity') sorted.sort((a, b) => a.editionRemaining - b.editionRemaining);
    return sorted;
  }, [selectedStyle, selectedMedium, savedOnly, wishlist, searchQuery, sortBy]);

  return (
    <div data-agent="shop-page" className="min-h-[100dvh] bg-[#F6F5F0] pt-28 pb-24 text-[#121215]">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        {/* Top Masthead */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#121215]/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-label text-xs font-bold tracking-[0.2em] text-[#1F44D8] uppercase">
              ATELIER CATALOG · DROP 07 EDITIONS
            </p>
            <h1
              id="view-heading"
              tabIndex={-1}
              className="mt-3 font-display text-4xl leading-none font-extrabold tracking-tight text-[#121215] focus:outline-none sm:text-6xl"
            >
              Collect Bacich Artstyles.
            </h1>
            <p className="mt-3 max-w-[58ch] text-base text-[#5A5852]">
              Every original canvas, 3D shadow crate, and numbered print ships direct from David Bacich&apos;s studio with a serialized holographic Certificate of Authenticity.
            </p>
          </div>

          {/* Search Input */}
          <div className="w-full max-w-md">
            <label htmlFor="shop-search-input" className="sr-only">
              Search artworks by title, medium, or style
            </label>
            <div className="flex items-center gap-3 rounded-full border border-[#121215]/15 bg-white px-4 py-3 shadow-xs focus-within:border-[#1F44D8]">
              <MagnifyingGlass weight="bold" className="h-4 w-4 text-[#5A5852]" />
              <input
                id="shop-search-input"
                type="search"
                enterKeyHint="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search impasto, assemblage, gold leaf..."
                className="w-full bg-transparent text-sm text-[#121215] placeholder:text-[#5A5852] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Filter & Sort Controls */}
        <div className="mt-8 space-y-4">
          {/* Row 1: Artstyle Series Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-agent="filter-style-all"
              onClick={() => {
                sfxBoop();
                setSelectedStyle('all');
              }}
              className={`rounded-full px-4 py-2 text-xs font-bold tracking-wide uppercase transition active:scale-[0.98] ${
                selectedStyle === 'all'
                  ? 'bg-[#1F44D8] text-white shadow-sm'
                  : 'border border-[#121215]/12 bg-white text-[#121215]/80 hover:border-[#121215]/30'
              }`}
            >
              All Artstyles ({ART_PRODUCTS.length})
            </button>

            {ARTSTYLE_COLLECTIONS.map((col) => (
              <button
                key={col.id}
                type="button"
                data-agent={`filter-style-${col.id}`}
                onClick={() => {
                  sfxBoop();
                  setSelectedStyle(col.id);
                }}
                className={`rounded-full px-4 py-2 text-xs font-bold tracking-wide uppercase transition active:scale-[0.98] ${
                  selectedStyle === col.id
                    ? 'bg-[#1F44D8] text-white shadow-sm'
                    : 'border border-[#121215]/12 bg-white text-[#121215]/80 hover:border-[#121215]/30'
                }`}
              >
                <span className="font-mono-label mr-1.5 opacity-65">{col.index}</span>
                {col.name}
              </button>
            ))}
          </div>

          {/* Row 2: Medium Chips + Wishlist Toggle + Sort */}
          <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#121215]/10 bg-white p-4 shadow-xs lg:flex-row lg:items-center">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 inline-flex items-center gap-1.5 font-mono-label text-[11px] text-[#5A5852] uppercase">
                <SlidersHorizontal weight="bold" className="h-3.5 w-3.5 text-[#1F44D8]" />
                Medium:
              </span>
              {mediums.map((med) => (
                <button
                  key={med}
                  type="button"
                  onClick={() => {
                    sfxBoop();
                    setSelectedMedium(med);
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition active:scale-[0.98] ${
                    selectedMedium === med
                      ? 'bg-[#121215] text-white'
                      : 'bg-[#F6F5F0] text-[#121215]/75 hover:text-[#121215]'
                  }`}
                >
                  {med}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  sfxBoop();
                  setSavedOnly((v) => !v);
                }}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition active:scale-[0.98] ${
                  savedOnly
                    ? 'border-[#1F44D8] bg-[#1F44D8]/10 text-[#1F44D8]'
                    : 'border-[#121215]/12 bg-[#F6F5F0] text-[#121215]/80 hover:border-[#121215]/30'
                }`}
              >
                <Heart weight={savedOnly ? 'fill' : 'bold'} className="h-3.5 w-3.5" />
                <span>Saved ({wishlist.length})</span>
              </button>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="shop-sort-select"
                  className="font-mono-label text-[11px] text-[#5A5852] uppercase"
                >
                  Sort:
                </label>
                <select
                  id="shop-sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="rounded-full border border-[#121215]/15 bg-[#F6F5F0] px-4 py-2 text-xs font-semibold text-[#121215] focus:border-[#1F44D8] focus:outline-none"
                >
                  <option value="featured">Curated Order</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="scarcity">Edition Scarcity</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-16 rounded-[32px] border border-[#121215]/10 bg-white p-12 text-center shadow-xs">
            <Sparkle weight="duotone" className="mx-auto h-10 w-10 text-[#1F44D8]" />
            <h2 className="mt-4 font-display text-2xl font-bold text-[#121215]">
              No studio pieces match those filters
            </h2>
            <p className="mt-2 text-sm text-[#5A5852]">
              Reset your search or explore all four Bacich Artstyle collections.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedStyle('all');
                setSelectedMedium('All');
                setSavedOnly(false);
                setSearchQuery('');
              }}
              className="mt-6 rounded-full bg-[#1F44D8] px-6 py-3 text-xs font-bold text-white"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((art: ArtProduct) => {
              const isSaved = wishlist.includes(art.id);
              const isTransitioning = activeTransitionSlug === art.slug;

              return (
                <article
                  key={art.id}
                  data-agent={`shop-card-${art.slug}`}
                  className="group flex flex-col justify-between overflow-hidden rounded-[32px] border border-[#121215]/10 bg-white p-4 shadow-[0_6px_24px_rgba(18,18,21,0.05)] transition duration-300 hover:border-[#1F44D8]/40 hover:shadow-[0_14px_36px_rgba(18,18,21,0.09)]"
                >
                  <div>
                    <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-[#ECEAE2]">
                      <button
                        type="button"
                        data-agent={`open-product-${art.slug}`}
                        onClick={() => navigate({ name: 'product', slug: art.slug }, art.slug)}
                        className="block h-full w-full text-left focus-visible:ring-2 focus-visible:ring-[#1F44D8] focus-visible:outline-none"
                      >
                        <img
                          src={art.image}
                          alt={`${art.title} (${art.medium})`}
                          style={
                            isTransitioning
                              ? ({ viewTransitionName: 'active-artwork' } as React.CSSProperties)
                              : undefined
                          }
                          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                        />
                      </button>

                      <div className="pointer-events-none absolute inset-x-3.5 top-3.5 flex items-center justify-between">
                        <span className="rounded-full border border-[#121215]/10 bg-white/92 px-3 py-1 font-mono-label text-[10px] font-bold tracking-[0.14em] text-[#121215] uppercase shadow-xs backdrop-blur-md">
                          {art.isOneOfOne
                            ? '1-OF-1 ORIGINAL'
                            : `${art.editionRemaining}/${art.editionTotal} LEFT`}
                        </span>

                        <button
                          type="button"
                          aria-label={isSaved ? `Unsave ${art.title}` : `Save ${art.title}`}
                          onClick={() => toggleWishlist(art.id)}
                          className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full border border-[#121215]/10 bg-white/92 text-[#121215] shadow-xs backdrop-blur-md transition hover:text-[#1F44D8] active:scale-95"
                        >
                          <Heart
                            weight={isSaved ? 'fill' : 'bold'}
                            className={`h-4 w-4 ${isSaved ? 'text-[#1F44D8]' : ''}`}
                          />
                        </button>
                      </div>

                      {art.bestseller && (
                        <span className="pointer-events-none absolute bottom-3.5 left-3.5 rounded-full bg-[#1F44D8] px-3 py-1 font-mono-label text-[10px] font-bold text-white uppercase shadow-sm">
                          COLLECTOR FAVORITE
                        </span>
                      )}
                    </div>

                    <div className="mt-4 px-1">
                      <p className="font-mono-label text-[11px] font-bold tracking-[0.15em] text-[#1F44D8] uppercase">
                        {art.artstyleLabel} · {art.medium}
                      </p>
                      <button
                        type="button"
                        onClick={() => navigate({ name: 'product', slug: art.slug }, art.slug)}
                        className="mt-1 block text-left font-display text-xl font-bold tracking-tight text-[#121215] transition hover:text-[#1F44D8]"
                      >
                        {art.title}
                      </button>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#5A5852]">
                        {art.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 px-1">
                    <VariantToggle
                      productSlug={art.slug}
                      value={getVariant(art.id)}
                      onChange={(v) => setVariant(art.id, v)}
                    />
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#121215]/10 px-1 pt-4">
                    <div>
                      <span className="block font-mono-label text-[10px] text-[#5A5852] uppercase">
                        {getVariant(art.id) === 'original' ? 'ORIGINAL PICTURE' : 'NORMAL PICTURE'}
                      </span>
                      <span className="font-mono-label text-xl font-bold text-[#121215]">
                        ${getVariant(art.id) === 'original' ? art.originalPrice : art.basePrice}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label={`Customize ${art.title}`}
                        onClick={() => navigate({ name: 'product', slug: art.slug }, art.slug)}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#121215]/15 bg-[#F6F5F0] text-[#121215] transition hover:border-[#1F44D8] hover:text-[#1F44D8] active:scale-[0.97]"
                      >
                        <ArrowUpRight weight="bold" className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        data-agent={`shop-add-${art.slug}`}
                        onClick={() => addToCart(art, { editionId: getVariant(art.id) })}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#1F44D8] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#1836B2] active:scale-[0.97]"
                      >
                        <ShoppingBagOpen weight="bold" className="h-4 w-4" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
