import { useState } from 'react';
import {
  ShoppingBagOpen,
  SpeakerHigh,
  SpeakerSlash,
  Heart,
  List,
  X,
  Sparkle,
} from '@phosphor-icons/react';
import { useStore } from '../context/StoreContext';
import { ART_PRODUCTS } from '../data/catalog';

export function Navbar() {
  const {
    route,
    navigate,
    cartCount,
    isCartDrawerOpen,
    openCartDrawer,
    soundEnabled,
    toggleSound,
    wishlist,
    sfxBoop,
  } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const goHomeSection = (sectionId?: string) => {
    sfxBoop();
    setMobileMenuOpen(false);
    if (route.name !== 'home') {
      navigate({ name: 'home' });
      if (sectionId) {
        window.setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      }
    } else if (sectionId) {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header
      data-agent="site-header"
      className="fixed inset-x-0 top-0 z-40 px-4 pt-4 md:px-8 md:pt-6"
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4">
        {/* Official Bacich Arts Logo Pill */}
        <button
          type="button"
          data-agent="brand-home-trigger"
          onClick={() => goHomeSection()}
          aria-label="Bacich Arts - Artstyles Atelier Home"
          className="studio-glass group flex items-center rounded-full px-3.5 py-1.5 text-left transition duration-200 hover:border-[#1F44D8]/45 hover:bg-white active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#1F44D8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F5F0] focus-visible:outline-none sm:px-4 sm:py-2"
        >
          <img
            src="/logo.png"
            alt="Bacich Arts · Artstyles Atelier"
            className="h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02] sm:h-10"
          />
        </button>

        {/* Center Navigation Pill (Desktop) */}
        <nav
          aria-label="Primary studio navigation"
          data-agent="primary-nav"
          className="studio-glass hidden items-center gap-1 rounded-full p-1.5 lg:flex"
        >
          <button
            type="button"
            onClick={() => goHomeSection()}
            className={`rounded-full px-4 py-2 text-sm font-medium transition duration-200 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#1F44D8] focus-visible:outline-none ${
              route.name === 'home'
                ? 'bg-[#121215] text-white'
                : 'text-[#121215]/75 hover:bg-[#121215]/6 hover:text-[#121215]'
            }`}
          >
            Atelier
          </button>

          <button
            type="button"
            data-agent="nav-artstyles"
            onClick={() => goHomeSection('artstyles-stage')}
            className="rounded-full px-4 py-2 text-sm font-medium text-[#121215]/75 transition duration-200 hover:bg-[#121215]/6 hover:text-[#121215] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#1F44D8] focus-visible:outline-none"
          >
            4 Artstyles
          </button>

          <button
            type="button"
            data-agent="nav-shop"
            onClick={() => {
              sfxBoop();
              navigate({ name: 'shop', filterStyle: 'all' });
            }}
            className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition duration-200 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#1F44D8] focus-visible:outline-none ${
              route.name === 'shop'
                ? 'bg-[#121215] text-white'
                : 'text-[#121215]/75 hover:bg-[#121215]/6 hover:text-[#121215]'
            }`}
          >
            <span>Shop Works</span>
            <span className="font-mono-label text-[10px] opacity-65">
              {ART_PRODUCTS.length}
            </span>
          </button>

          <button
            type="button"
            data-agent="nav-product-page"
            onClick={() => {
              sfxBoop();
              navigate({ name: 'product', slug: ART_PRODUCTS[0].slug });
            }}
            className={`rounded-full px-4 py-2 text-sm font-medium transition duration-200 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#1F44D8] focus-visible:outline-none ${
              route.name === 'product'
                ? 'bg-[#121215] text-white'
                : 'text-[#121215]/75 hover:bg-[#121215]/6 hover:text-[#121215]'
            }`}
          >
            Product Page
          </button>

          <button
            type="button"
            data-agent="nav-cart-page"
            onClick={() => {
              sfxBoop();
              navigate({ name: 'cart' });
            }}
            className={`rounded-full px-4 py-2 text-sm font-medium transition duration-200 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#1F44D8] focus-visible:outline-none ${
              route.name === 'cart'
                ? 'bg-[#121215] text-white'
                : 'text-[#121215]/75 hover:bg-[#121215]/6 hover:text-[#121215]'
            }`}
          >
            Collector Bag
          </button>

          <button
            type="button"
            data-agent="nav-checkout"
            onClick={() => {
              sfxBoop();
              navigate({ name: 'checkout' });
            }}
            className={`rounded-full px-4 py-2 text-sm font-medium transition duration-200 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#1F44D8] focus-visible:outline-none ${
              route.name === 'checkout'
                ? 'bg-[#121215] text-white'
                : 'text-[#121215]/75 hover:bg-[#121215]/6 hover:text-[#121215]'
            }`}
          >
            Checkout
          </button>
        </nav>

        {/* Right Action Controls */}
        <div className="flex items-center gap-2">
          {/* Procedural React Bits Audio Toggle */}
          <button
            type="button"
            data-agent="sound-toggle"
            onClick={toggleSound}
            aria-label={soundEnabled ? 'Mute studio UI sound effects' : 'Enable studio UI sound effects'}
            title={soundEnabled ? 'React Bits Web Audio SFX On' : 'React Bits Web Audio SFX Muted'}
            className="studio-glass hidden h-11 items-center gap-2 rounded-full px-3.5 text-xs font-medium text-[#121215]/85 transition duration-200 hover:border-[#1F44D8]/45 hover:text-[#121215] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#1F44D8] focus-visible:outline-none sm:flex"
          >
            {soundEnabled ? (
              <SpeakerHigh weight="bold" className="h-4 w-4 text-[#1F44D8]" />
            ) : (
              <SpeakerSlash weight="bold" className="h-4 w-4 text-[#5A5852]" />
            )}
            <span className="font-mono-label text-[10px] tracking-[0.14em] uppercase">
              {soundEnabled ? 'SFX' : 'MUTE'}
            </span>
          </button>

          {/* Saved Wishlist Quick Filter */}
          <button
            type="button"
            data-agent="wishlist-nav-button"
            onClick={() => {
              sfxBoop();
              navigate({ name: 'shop', filterStyle: 'all' });
            }}
            aria-label={`Saved works (${wishlist.length})`}
            className="studio-glass relative flex h-11 w-11 items-center justify-center rounded-full text-[#121215]/85 transition duration-200 hover:border-[#1F44D8]/45 hover:text-[#1F44D8] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#1F44D8] focus-visible:outline-none"
          >
            <Heart weight={wishlist.length > 0 ? 'fill' : 'bold'} className="h-4 w-4 text-[#1F44D8]" />
            {wishlist.length > 0 && (
              <span className="font-mono-label absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#1F44D8] px-1 text-[10px] font-bold text-white shadow-sm">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Primary Collector Cart Drawer Trigger */}
          <button
            type="button"
            id="cart-drawer-trigger"
            data-agent="open-cart-drawer"
            aria-controls="collector-cart-drawer"
            aria-expanded={isCartDrawerOpen}
            onClick={openCartDrawer}
            className="flex h-11 items-center gap-2.5 rounded-full bg-[#1F44D8] px-4 text-sm font-bold text-white shadow-[0_8px_24px_rgba(31,68,216,0.28)] transition duration-200 hover:scale-[1.02] hover:bg-[#1836B2] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#1F44D8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F5F0] focus-visible:outline-none md:px-5"
          >
            <ShoppingBagOpen weight="bold" className="h-4 w-4" />
            <span className="hidden sm:inline">Bag</span>
            <span className="font-mono-label flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1.5 text-xs font-bold text-[#1F44D8]">
              {cartCount}
            </span>
          </button>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            data-agent="mobile-menu-trigger"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="studio-glass flex h-11 w-11 items-center justify-center rounded-full text-[#121215] transition duration-200 hover:border-[#1F44D8]/45 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#1F44D8] focus-visible:outline-none lg:hidden"
          >
            {mobileMenuOpen ? <X weight="bold" className="h-5 w-5" /> : <List weight="bold" className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Sheet */}
      {mobileMenuOpen && (
        <div className="studio-glass mx-auto mt-3 max-w-[1400px] rounded-3xl p-4 shadow-xl lg:hidden">
          <div className="grid grid-cols-1 gap-2">
            <button
              type="button"
              onClick={() => goHomeSection()}
              className="flex items-center justify-between rounded-2xl px-4 py-3 text-left text-base font-semibold text-[#121215] hover:bg-[#121215]/5"
            >
              <span>Atelier Home</span>
              <Sparkle weight="fill" className="h-4 w-4 text-[#1F44D8]" />
            </button>
            <button
              type="button"
              onClick={() => goHomeSection('artstyles-stage')}
              className="rounded-2xl px-4 py-3 text-left text-base font-semibold text-[#121215] hover:bg-[#121215]/5"
            >
              4 Signature Artstyles
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                navigate({ name: 'shop', filterStyle: 'all' });
              }}
              className="rounded-2xl px-4 py-3 text-left text-base font-semibold text-[#121215] hover:bg-[#121215]/5"
            >
              Shop All Artworks ({ART_PRODUCTS.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                navigate({ name: 'product', slug: ART_PRODUCTS[0].slug });
              }}
              className="rounded-2xl px-4 py-3 text-left text-base font-semibold text-[#121215] hover:bg-[#121215]/5"
            >
              Product Page (All 8 Works)
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                navigate({ name: 'cart' });
              }}
              className="rounded-2xl px-4 py-3 text-left text-base font-semibold text-[#121215] hover:bg-[#121215]/5"
            >
              Collector Bag ({cartCount})
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                navigate({ name: 'checkout' });
              }}
              className="rounded-2xl bg-[#1F44D8] px-4 py-3 text-center text-base font-bold text-white"
            >
              Express Checkout
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
