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
      sparkColor="#C4F53A"
      sparkSize={10}
      sparkRadius={18}
      sparkCount={8}
      duration={420}
      disabled={!!reduceMotion}
    >
      <div className="relative min-h-[100dvh] bg-[#0A0A0C] text-[#F4F2EC]">
        {/* Fixed subtle SVG fractal film grain overlay (pointer-events-none GPU-safe) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 opacity-[0.04]"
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
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[#C4F53A]/45 bg-[#131317]/95 px-5 py-2.5 text-xs font-semibold text-[#F4F2EC] shadow-2xl backdrop-blur-xl"
          >
            <span className="mr-2 text-[#C4F53A]">✦</span>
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
