import { useReducedMotion } from 'motion/react';
import ClickSpark from './components/react-bits/ClickSpark';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { HomeView } from './views/HomeView';
import { ShopView } from './views/ShopView';
import { ProductDetailView } from './views/ProductDetailView';
import { CartView } from './views/CartView';
import { CheckoutView } from './views/CheckoutView';

function StoreShell() {
  const { route, toastMessage } = useStore();
  const reduceMotion = useReducedMotion();

  return (
    <ClickSpark
      sparkColor="#1F44D8"
      sparkSize={10}
      sparkRadius={18}
      sparkCount={8}
      duration={420}
      disabled={!!reduceMotion}
    >
      <div className="relative min-h-[100dvh] bg-[#F6F5F0] text-[#121215]">
        {/* Fixed subtle SVG cotton-paper grain overlay (pointer-events-none GPU-safe) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 opacity-[0.035] mix-blend-multiply"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
        />

        <Navbar />

        <main id="main-content">
          {route.name === 'home' && <HomeView />}
          {route.name === 'shop' && <ShopView initialStyle={route.filterStyle} />}
          {route.name === 'product' && <ProductDetailView slug={route.slug} />}
          {route.name === 'cart' && <CartView />}
          {route.name === 'checkout' && <CheckoutView />}
        </main>

        <Footer />
        <CartDrawer />

        {/* Live Studio Toast Notification */}
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[#121215]/15 bg-white/95 px-5 py-2.5 text-xs font-semibold text-[#121215] shadow-[0_12px_36px_rgba(18,18,21,0.14)] backdrop-blur-xl"
          >
            <span className="mr-2 text-[#1F44D8]">✦</span>
            {toastMessage}
          </div>
        )}
      </div>
    </ClickSpark>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <StoreShell />
    </StoreProvider>
  );
}
