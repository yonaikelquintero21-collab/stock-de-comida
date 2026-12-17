import React, { useEffect, useState } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { X, Plus, ShoppingBag, ArrowUp, MessageCircle } from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MarqueeStrip } from './components/MarqueeStrip';
import { PromosSection } from './components/PromosSection';
import { MenuSection, type CartEntry } from './components/MenuSection';
import { GallerySection } from './components/GallerySection';
import { LocationSection } from './components/LocationSection';
import { OrderDrawer } from './components/OrderDrawer';
import { Footer } from './components/Footer';
import { BRAND_INFO, MENU_ITEMS, type GalleryPost, type MenuItem } from './data/menu';
import { useDeviceTier } from './lib/useDeviceTier';

interface FlyerModalState {
  src: string;
  title: string;
}

export function App() {
  const { tier, reducedMotion } = useDeviceTier();
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'Yape / Plin' | 'Efectivo (Soles)' | 'Transferencia'>(
    'Yape / Plin'
  );
  const [flyerModal, setFlyerModal] = useState<FlyerModalState | null>(null);
  const [postModal, setPostModal] = useState<GalleryPost | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [locationVisible, setLocationVisible] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setFlyerModal(null);
        setPostModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Hide floating WhatsApp pill once the user reaches #ubicacion (which already shows "Abrir WhatsApp de Pedidos")
  useEffect(() => {
    const target = document.getElementById('ubicacion');
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setLocationVisible(entry.isIntersecting);
      },
      { threshold: 0.12 }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const handleAdd = (item: MenuItem, variant?: string) => {
    setCart((prev) => {
      const idx = prev.findIndex((c) => c.item.id === item.id && c.variant === variant);
      if (idx >= 0) {
        return prev.map((c, i) => (i === idx ? { ...c, quantity: c.quantity + 1 } : c));
      }
      return [...prev, { item, variant, quantity: 1 }];
    });
    const label = variant ? `${item.name} (${variant})` : item.name;
    showToast(`Agregado: ${label}`);
  };

  const handleSelectFeaturedItem = (item: MenuItem) => {
    handleAdd(item);
    setDrawerOpen(true);
  };

  const handleUpdateQty = (itemId: string, variant: string | undefined, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) =>
          c.item.id === itemId && c.variant === variant
            ? { ...c, quantity: c.quantity + delta }
            : c
        )
        .filter((c) => c.quantity > 0)
    );
  };

  const handleRemove = (itemId: string, variant: string | undefined) => {
    setCart((prev) => prev.filter((c) => !(c.item.id === itemId && c.variant === variant)));
  };

  const cartCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);

  const handleQuickAddClassic = () => {
    const clasica = MENU_ITEMS.find((m) => m.id === 'burger-clasica');
    if (clasica) {
      handleAdd(clasica);
      setDrawerOpen(true);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: tier === 'low' || reducedMotion ? 'auto' : 'smooth',
    });
  };

  const showFloatingWhatsApp = !drawerOpen && !locationVisible;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0D0D0D] text-[#FAF8F5] overflow-x-clip">
        <Header cartCount={cartCount} onOpenCart={() => setDrawerOpen(true)} />

        <main>
          <Hero onQuickAddClassic={handleQuickAddClassic} />
          <MarqueeStrip />
          <PromosSection
            cart={cart}
            onAddToCart={(item) => handleAdd(item)}
            onSelectFeaturedItem={handleSelectFeaturedItem}
            onOpenFlyer={(src, title) => setFlyerModal({ src, title })}
            onOpenCart={() => setDrawerOpen(true)}
          />
          <MenuSection
            cart={cart}
            onAdd={handleAdd}
            onUpdateQty={handleUpdateQty}
            onOpenFlyer={(src, title) => setFlyerModal({ src, title })}
          />
          <GallerySection
            onAddToCart={(item) => handleAdd(item)}
            onOpenPost={(post) => setPostModal(post)}
          />
          <LocationSection />
        </main>

        <Footer />

        {/* Side Floating WhatsApp Button (auto-hides on #ubicacion where Abrir WhatsApp de Pedidos appears) */}
        <AnimatePresence>
          {showFloatingWhatsApp && (
            <motion.a
              key="floating-whatsapp"
              href={BRAND_INFO.whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Escribir por WhatsApp a Lux Bur"
              initial={reducedMotion ? false : { opacity: 0, y: 12, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.94 }}
              transition={{ duration: 0.22 }}
              className={`fixed z-30 inline-flex items-center gap-2 pl-2 pr-3.5 py-2 rounded-full border border-[#FF6B00]/65 bg-[#19120C]/95 hover:border-[#F5B700] hover:bg-[#241A10] text-[#FAF8F5] text-xs font-bold shadow-[0_14px_34px_rgba(0,0,0,0.75)] transition-colors ${
                cartCount > 0 ? 'bottom-20 left-4 sm:left-auto sm:bottom-5 sm:right-6' : 'bottom-5 left-4 sm:left-auto sm:bottom-5 sm:right-6'
              }`}
            >
              <span className="w-7 h-7 rounded-full bg-gradient-to-br from-[#FF6B00] to-[#F5B700] text-[#0D0D0D] inline-flex items-center justify-center shrink-0">
                <MessageCircle className="w-4 h-4" />
              </span>
              <span>WhatsApp</span>
            </motion.a>
          )}
        </AnimatePresence>

        {/* Back to Top Button */}
        <AnimatePresence>
          {showScrollTop && !drawerOpen && (
            <motion.button
              key="scroll-top"
              type="button"
              onClick={scrollToTop}
              aria-label="Volver arriba"
              title="Volver arriba"
              initial={reducedMotion ? false : { opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.2 }}
              className={`fixed right-4 sm:right-6 z-30 inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#FF6B00]/65 bg-[#19120C]/95 hover:bg-[#FF6B00] hover:text-[#0D0D0D] text-[#FAF8F5] shadow-[0_10px_28px_rgba(0,0,0,0.75)] transition-colors cursor-pointer ${
                cartCount > 0
                  ? 'bottom-20 sm:bottom-20'
                  : locationVisible
                    ? 'bottom-5 sm:bottom-6'
                    : 'bottom-5 sm:bottom-20'
              }`}
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Mobile Floating Order Bar */}
        {cartCount > 0 && !drawerOpen && (
          <div className="fixed bottom-4 inset-x-4 z-30 sm:hidden">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="w-full flex items-center justify-between px-4 py-3.5 rounded-xl bg-[#FF6B00] text-[#0D0D0D] font-bold text-sm shadow-[0_12px_30px_rgba(0,0,0,0.75)] cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <ShoppingBag className="w-4 h-4" />
                <span>Ver Tu Pedido</span>
              </span>
              <span className="tabular-nums px-2 py-0.5 rounded bg-[#0D0D0D] text-[#FAF8F5] text-xs">
                {cartCount} {cartCount === 1 ? 'ítem' : 'ítems'}
              </span>
            </button>
          </div>
        )}

        {/* Subtle Add Confirmation Toast */}
        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-20 sm:bottom-6 left-4 sm:left-1/2 sm:-translate-x-1/2 z-40 px-4 py-2.5 rounded-lg bg-[#151515] border border-[#F5B700]/60 text-[#FAF8F5] text-xs sm:text-sm font-semibold shadow-2xl max-w-[calc(100vw-5rem)] sm:max-w-md truncate"
          >
            {toast}
          </div>
        )}

        <OrderDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          cart={cart}
          paymentMethod={paymentMethod}
          onChangePaymentMethod={setPaymentMethod}
          onUpdateQty={handleUpdateQty}
          onRemove={handleRemove}
          onClear={() => setCart([])}
        />

        {/* Image / Flyer Zoom Modal */}
        {flyerModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
            role="dialog"
            aria-modal="true"
            aria-label={flyerModal.title}
            onClick={() => setFlyerModal(null)}
          >
            <div
              className="relative max-w-2xl w-full bg-[#151515] border border-[#FAF8F5]/18 rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-4 py-3 border-b border-[#FAF8F5]/12 flex items-center justify-between">
                <p className="font-display font-bold uppercase text-xl text-[#FAF8F5]">
                  {flyerModal.title}
                </p>
                <button
                  type="button"
                  onClick={() => setFlyerModal(null)}
                  aria-label="Cerrar vista ampliada"
                  className="p-1.5 rounded-lg hover:bg-[#1E1A17] text-[#C8C0B4] hover:text-[#FAF8F5] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="bg-[#0D0D0D] max-h-[78vh] overflow-auto flex items-center justify-center p-2">
                <img
                  src={flyerModal.src}
                  alt={flyerModal.title}
                  className="max-h-[74vh] w-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {/* Gallery Post Modal */}
        {postModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
            role="dialog"
            aria-modal="true"
            aria-label={postModal.title}
            onClick={() => setPostModal(null)}
          >
            <div
              className="relative max-w-2xl w-full bg-[#151515] border border-[#FAF8F5]/18 rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-5 py-3.5 border-b border-[#FAF8F5]/12 flex items-center justify-between">
                <div>
                  <p className="font-display font-bold uppercase text-2xl text-[#FAF8F5]">
                    {postModal.title}
                  </p>
                  <p className="text-xs text-[#F5B700] font-medium">
                    {postModal.categoryLabel} · {postModal.date}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPostModal(null)}
                  aria-label="Cerrar publicación"
                  className="p-1.5 rounded-lg hover:bg-[#1E1A17] text-[#C8C0B4] hover:text-[#FAF8F5] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="bg-[#0D0D0D] max-h-[60vh] overflow-hidden flex items-center justify-center">
                <img
                  src={postModal.image}
                  alt={postModal.title}
                  className="max-h-[58vh] w-auto object-contain"
                />
              </div>
              <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm text-[#C8C0B4] leading-relaxed">{postModal.caption}</p>
                {postModal.linkedMenuItemId && (
                  <button
                    type="button"
                    onClick={() => {
                      const item = MENU_ITEMS.find((m) => m.id === postModal.linkedMenuItemId);
                      if (item) handleAdd(item);
                      setPostModal(null);
                    }}
                    className="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#FF6B00] hover:bg-[#E05600] text-[#0D0D0D] font-bold text-sm cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Agregar al Pedido</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
