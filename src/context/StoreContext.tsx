import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  ART_PRODUCTS,
  EDITION_OPTIONS,
  FRAME_OPTIONS,
  type ArtProduct,
  type ArtstyleId,
} from '../data/catalog';
import { playSound, preloadSound, setSoundMuted } from '../lib/sounds/react-bits-sound';
import boopRecipe from '../lib/sounds/boop';
import drawerRecipe from '../lib/sounds/drawer';
import confettiRecipe from '../lib/sounds/confetti';

export type RouteView =
  | { name: 'home' }
  | { name: 'shop'; filterStyle?: ArtstyleId | 'all' }
  | { name: 'product'; slug: string }
  | { name: 'cart' }
  | { name: 'checkout' };

export interface CartItem {
  key: string;
  product: ArtProduct;
  editionId: string;
  editionLabel: string;
  dimensions: string;
  frameId: string;
  frameLabel: string;
  unitPrice: number;
  quantity: number;
}

export interface CompletedOrder {
  orderNumber: string;
  createdAt: string;
  collectorName: string;
  email: string;
  shippingAddress: string;
  shippingMethodLabel: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shippingCost: number;
  total: number;
}

interface StoreContextValue {
  route: RouteView;
  navigate: (next: RouteView, transitionSlug?: string) => void;
  activeTransitionSlug: string | null;
  cart: CartItem[];
  cartCount: number;
  subtotal: number;
  discountAmount: number;
  promoCode: string | null;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  removePromoCode: () => void;
  addToCart: (
    product: ArtProduct,
    options?: { editionId?: string; frameId?: string; quantity?: number; openDrawer?: boolean }
  ) => void;
  buyNow: (product: ArtProduct, options?: { editionId?: string; frameId?: string; quantity?: number }) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  isCartDrawerOpen: boolean;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  sfxBoop: () => void;
  sfxDrawer: () => void;
  sfxConfetti: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  lastOrder: CompletedOrder | null;
  completeOrder: (order: Omit<CompletedOrder, 'orderNumber' | 'createdAt'>) => CompletedOrder;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function parseUrlToRoute(): RouteView {
  if (typeof window === 'undefined') return { name: 'home' };
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(window.location.search);

  if (path === '/shop') {
    const styleParam = params.get('style') as ArtstyleId | null;
    return { name: 'shop', filterStyle: styleParam || 'all' };
  }
  if (path.startsWith('/product/')) {
    const slug = path.replace('/product/', '');
    return { name: 'product', slug };
  }
  if (path === '/cart') return { name: 'cart' };
  if (path === '/checkout') return { name: 'checkout' };
  return { name: 'home' };
}

function routeToUrl(route: RouteView): string {
  switch (route.name) {
    case 'home':
      return '/';
    case 'shop':
      return route.filterStyle && route.filterStyle !== 'all'
        ? `/shop?style=${route.filterStyle}`
        : '/shop';
    case 'product':
      return `/product/${route.slug}`;
    case 'cart':
      return '/cart';
    case 'checkout':
      return '/checkout';
  }
}

export function computeUnitPrice(product: ArtProduct, editionId: string, frameId: string): {
  unitPrice: number;
  editionLabel: string;
  dimensions: string;
  frameLabel: string;
} {
  const frame = FRAME_OPTIONS.find((f) => f.id === frameId) ?? FRAME_OPTIONS[0];
  if (product.isOneOfOne || product.medium === 'Collector Pack' || product.medium === 'Sculptural Object') {
    return {
      unitPrice: Math.round(product.basePrice + frame.priceDelta),
      editionLabel: product.isOneOfOne ? '1-of-1 Studio Original' : `Limited Edition (${product.editionTotal})`,
      dimensions: product.dimensions,
      frameLabel: frame.label,
    };
  }
  const edition = EDITION_OPTIONS.find((e) => e.id === editionId) ?? EDITION_OPTIONS[0];
  return {
    unitPrice: Math.round(product.basePrice * edition.priceMultiplier + frame.priceDelta),
    editionLabel: edition.label,
    dimensions: edition.dimensions,
    frameLabel: frame.label,
  };
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<RouteView>(() => parseUrlToRoute());
  const [activeTransitionSlug, setActiveTransitionSlug] = useState<string | null>(null);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [promoCode, setPromoCode] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [lastOrder, setLastOrder] = useState<CompletedOrder | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('bacich_sound_v1');
      return saved ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('bacich_wishlist_v1');
      return saved ? JSON.parse(saved) : ['art-01'];
    } catch {
      return ['art-01'];
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('bacich_cart_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    // Seed 1 signature print so first-time testers can also test Cart & Checkout immediately if desired
    const starter = ART_PRODUCTS[3]; // Syncopated Checkers Vol. II ($260)
    const pricing = computeUnitPrice(starter, 'studio-print', 'obsidian-gallery');
    return [
      {
        key: `${starter.id}:studio-print:obsidian-gallery`,
        product: starter,
        editionId: 'studio-print',
        editionLabel: pricing.editionLabel,
        dimensions: pricing.dimensions,
        frameId: 'obsidian-gallery',
        frameLabel: pricing.frameLabel,
        unitPrice: pricing.unitPrice,
        quantity: 1,
      },
    ];
  });

  useEffect(() => {
    setSoundMuted(!soundEnabled);
    try {
      localStorage.setItem('bacich_sound_v1', JSON.stringify(soundEnabled));
    } catch {
      // ignore
    }
    if (soundEnabled) {
      preloadSound(boopRecipe);
      preloadSound(drawerRecipe);
      preloadSound(confettiRecipe);
    }
  }, [soundEnabled]);

  useEffect(() => {
    try {
      localStorage.setItem('bacich_cart_v1', JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('bacich_wishlist_v1', JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseUrlToRoute());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }, []);

  const sfxBoop = useCallback(() => {
    if (soundEnabled) playSound(boopRecipe, { variation: 0.25 }).catch(() => undefined);
  }, [soundEnabled]);

  const sfxDrawer = useCallback(() => {
    if (soundEnabled) playSound(drawerRecipe).catch(() => undefined);
  }, [soundEnabled]);

  const sfxConfetti = useCallback(() => {
    if (soundEnabled) playSound(confettiRecipe).catch(() => undefined);
  }, [soundEnabled]);

  const focusViewHeading = useCallback(() => {
    requestAnimationFrame(() => {
      const heading = document.getElementById('view-heading');
      if (heading) {
        heading.focus({ preventScroll: true });
      }
    });
  }, []);

  const navigate = useCallback(
    (next: RouteView, transitionSlug?: string) => {
      const url = routeToUrl(next);
      setIsCartDrawerOpen(false);

      if (transitionSlug) {
        setActiveTransitionSlug(transitionSlug);
      }

      const applyChange = () => {
        window.history.pushState({}, '', url);
        setRoute(next);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      };

      const docWithVT = document as Document & {
        startViewTransition?: (cb: () => void) => { finished: Promise<void> };
      };

      if (typeof docWithVT.startViewTransition === 'function') {
        const vt = docWithVT.startViewTransition(() => {
          applyChange();
        });
        vt.finished
          .catch(() => undefined)
          .finally(() => {
            setActiveTransitionSlug(null);
            focusViewHeading();
          });
      } else {
        applyChange();
        setActiveTransitionSlug(null);
        focusViewHeading();
      }
    },
    [focusViewHeading]
  );

  const openCartDrawer = useCallback(() => {
    sfxDrawer();
    setIsCartDrawerOpen(true);
  }, [sfxDrawer]);

  const closeCartDrawer = useCallback(() => {
    setIsCartDrawerOpen(false);
  }, []);

  const addToCart = useCallback(
    (
      product: ArtProduct,
      options?: { editionId?: string; frameId?: string; quantity?: number; openDrawer?: boolean }
    ) => {
      const editionId = options?.editionId ?? 'studio-print';
      const frameId = options?.frameId ?? 'unframed';
      const qty = options?.quantity ?? 1;
      const shouldOpen = options?.openDrawer ?? true;
      const key = `${product.id}:${editionId}:${frameId}`;
      const pricing = computeUnitPrice(product, editionId, frameId);

      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          const maxQty = product.isOneOfOne ? 1 : product.editionRemaining;
          return prev.map((item) =>
            item.key === key
              ? { ...item, quantity: Math.min(maxQty, item.quantity + qty) }
              : item
          );
        }
        return [
          ...prev,
          {
            key,
            product,
            editionId,
            editionLabel: pricing.editionLabel,
            dimensions: pricing.dimensions,
            frameId,
            frameLabel: pricing.frameLabel,
            unitPrice: pricing.unitPrice,
            quantity: product.isOneOfOne ? 1 : qty,
          },
        ];
      });

      sfxBoop();
      showToast(`Added "${product.title}" to Collector Bag`);
      if (shouldOpen) {
        setIsCartDrawerOpen(true);
      }
    },
    [sfxBoop, showToast]
  );

  const buyNow = useCallback(
    (product: ArtProduct, options?: { editionId?: string; frameId?: string; quantity?: number }) => {
      addToCart(product, { ...options, openDrawer: false });
      navigate({ name: 'checkout' });
    },
    [addToCart, navigate]
  );

  const updateQuantity = useCallback(
    (key: string, delta: number) => {
      sfxBoop();
      setCart((prev) =>
        prev
          .map((item) => {
            if (item.key !== key) return item;
            const maxQty = item.product.isOneOfOne ? 1 : item.product.editionRemaining;
            const nextQty = Math.min(maxQty, item.quantity + delta);
            return nextQty <= 0 ? null : { ...item, quantity: nextQty };
          })
          .filter((item): item is CartItem => item !== null)
      );
    },
    [sfxBoop]
  );

  const removeFromCart = useCallback(
    (key: string) => {
      sfxBoop();
      setCart((prev) => prev.filter((item) => item.key !== key));
      showToast('Removed artwork from Collector Bag');
    },
    [sfxBoop, showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoCode(null);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      sfxBoop();
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
        showToast(exists ? 'Removed from Saved Works' : 'Saved to Collector Wishlist');
        return next;
      });
    },
    [sfxBoop, showToast]
  );

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        setSoundMuted(false);
        playSound(boopRecipe).catch(() => undefined);
      }
      return next;
    });
  }, []);

  const subtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0),
    [cart]
  );

  const discountAmount = useMemo(() => {
    if (!promoCode) return 0;
    if (promoCode === 'BACICH15') return Math.round(subtotal * 0.15);
    if (promoCode === 'ATELIER10') return Math.round(subtotal * 0.1);
    return 0;
  }, [promoCode, subtotal]);

  const applyPromoCode = useCallback(
    (raw: string) => {
      const normalized = raw.trim().toUpperCase();
      if (normalized === 'BACICH15') {
        setPromoCode('BACICH15');
        sfxBoop();
        return { ok: true, message: 'Collector Club 15% privilege applied!' };
      }
      if (normalized === 'ATELIER10') {
        setPromoCode('ATELIER10');
        sfxBoop();
        return { ok: true, message: 'Studio Welcome 10% privilege applied!' };
      }
      return { ok: false, message: 'Try code BACICH15 for 15% Collector Privilege.' };
    },
    [sfxBoop]
  );

  const removePromoCode = useCallback(() => {
    setPromoCode(null);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const completeOrder = useCallback(
    (orderInput: Omit<CompletedOrder, 'orderNumber' | 'createdAt'>): CompletedOrder => {
      const created: CompletedOrder = {
        ...orderInput,
        orderNumber: `BC-${Math.floor(100000 + Math.random() * 900000)}`,
        createdAt: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
      };
      setLastOrder(created);
      setCart([]);
      setPromoCode(null);
      sfxConfetti();
      return created;
    },
    [sfxConfetti]
  );

  const value = useMemo(
    () => ({
      route,
      navigate,
      activeTransitionSlug,
      cart,
      cartCount,
      subtotal,
      discountAmount,
      promoCode,
      applyPromoCode,
      removePromoCode,
      addToCart,
      buyNow,
      updateQuantity,
      removeFromCart,
      clearCart,
      isCartDrawerOpen,
      openCartDrawer,
      closeCartDrawer,
      wishlist,
      toggleWishlist,
      soundEnabled,
      toggleSound,
      sfxBoop,
      sfxDrawer,
      sfxConfetti,
      toastMessage,
      showToast,
      lastOrder,
      completeOrder,
    }),
    [
      route,
      navigate,
      activeTransitionSlug,
      cart,
      cartCount,
      subtotal,
      discountAmount,
      promoCode,
      applyPromoCode,
      removePromoCode,
      addToCart,
      buyNow,
      updateQuantity,
      removeFromCart,
      clearCart,
      isCartDrawerOpen,
      openCartDrawer,
      closeCartDrawer,
      wishlist,
      toggleWishlist,
      soundEnabled,
      toggleSound,
      sfxBoop,
      sfxDrawer,
      sfxConfetti,
      toastMessage,
      showToast,
      lastOrder,
      completeOrder,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
