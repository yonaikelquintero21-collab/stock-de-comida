import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, Plus, Minus, Flame, Check } from 'lucide-react';
import { MENU_ITEMS, type MenuCategory, type MenuItem } from '../data/menu';
import { useDeviceTier } from '../lib/useDeviceTier';
import { CATEGORY_LABELS, MENU_ITEM_EN, useI18n } from '../lib/i18n';

export interface CartEntry {
  item: MenuItem;
  variant?: string;
  quantity: number;
}

interface MenuSectionProps {
  cart: CartEntry[];
  onAdd: (item: MenuItem, variant?: string) => void;
  onUpdateQty: (itemId: string, variant: string | undefined, delta: number) => void;
  onOpenFlyer: (src: string, title: string) => void;
}

const CATEGORIES: MenuCategory[] = [
  'Hamburguesas',
  'Broaster y Alitas',
  'Salchipapas y Hot Dogs',
  'Combos y Promos',
  'Frappes y Bebidas',
];

const MENU_BG_IMAGES = [
  { src: '/images/menu-bg-3.jpg', alt: 'Smash burger doble sobre parrilla oscura' },
  { src: '/images/menu-bg-2.jpg', alt: 'Combo hamburguesa y papas sobre fondo negro' },
  { src: '/images/menu-bg-1.jpg', alt: 'Alitas crujientes sobre pizarra oscura' },
  { src: '/images/menu-bg-4.jpg', alt: 'Hamburguesa gourmet sobre fondo negro' },
];

export const MenuSection: React.FC<MenuSectionProps> = ({
  cart,
  onAdd,
  onUpdateQty,
  onOpenFlyer,
}) => {
  const { tier, reducedMotion } = useDeviceTier();
  const { lang } = useI18n();
  const isEn = lang === 'en';
  const simpleMode = tier === 'low' || reducedMotion;

  const [activeCat, setActiveCat] = useState<MenuCategory>('Hamburguesas');
  const [query, setQuery] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setBgIndex((prev) => (prev + 1) % MENU_BG_IMAGES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (!q && item.category !== activeCat) return false;
      if (onlyFavorites && !item.houseFavorite) return false;
      if (q) {
        const hay = `${item.name} ${item.description} ${item.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [activeCat, query, onlyFavorites]);
  const getActiveVariant = (item: MenuItem) => {
    if (!item.variants || item.variants.length === 0) return undefined;
    return selectedVariants[item.id] ?? item.variants[0];
  };

  const getQtyInCart = (item: MenuItem, variant?: string) => {
    const found = cart.find((c) => c.item.id === item.id && c.variant === variant);
    return found ? found.quantity : 0;
  };

  const currentBg = MENU_BG_IMAGES[bgIndex];

  return (
    <section
      id="menu"
      className="relative scroll-mt-28 lg:scroll-mt-20 py-10 sm:py-20 overflow-hidden border-t border-[#FAF8F5]/12 bg-[#080808]"
    >
      {/* Animated Dark Fast-Food Photo Background with Deep Shading */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden bg-[#080808]" aria-hidden="true">
        <AnimatePresence mode="sync">
          <motion.img
            key={currentBg.src}
            src={currentBg.src}
            alt=""
            decoding="async"
            initial={reducedMotion ? false : { opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: simpleMode ? 0.6 : 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 w-full h-full object-cover object-center brightness-[0.38] contrast-110 saturate-95"
          />
        </AnimatePresence>
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(8,8,8,0.92) 0%, rgba(8,8,8,0.74) 48%, rgba(8,8,8,0.58) 100%), linear-gradient(180deg, #0D0D0D 0%, rgba(8,8,8,0.38) 16%, rgba(8,8,8,0.42) 84%, #0D0D0D 100%), radial-gradient(ellipse at 65% 45%, rgba(8,8,8,0) 28%, rgba(8,8,8,0.78) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7 sm:mb-8">
          <div>
            <h2 className="font-display font-extrabold uppercase text-4xl sm:text-5xl text-[#FAF8F5] tracking-tight">
              {isEn ? (
                <>
                  STOCK. <span className="text-[#FF6B00]">Menu</span>
                </>
              ) : (
                <>
                  Carta <span className="text-[#FF6B00]">STOCK.</span>
                </>
              )}
            </h2>
            <p className="mt-2 text-[#C8C0B4] max-w-2xl text-sm sm:text-base">
              {isEn
                ? 'Build your order with broaster, burgers, loaded fries, mixed wings, frappes or surprise gift boxes and send it directly to WhatsApp.'
                : 'Arma tu pedido con broaster, hamburguesas, salchipapas, alitas mixtas, frappes o cajitas sorpresas y envíalo directo a nuestro WhatsApp.'}
            </p>
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-col gap-4 pb-6 border-b border-[#FAF8F5]/14">
          <div
            className="flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap sm:overflow-visible items-center gap-2 pb-1 sm:pb-0"
            role="tablist"
            aria-label="Categorías del menú"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCat(cat)}
                  className={`relative px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? simpleMode
                        ? 'bg-[#FF6B00] text-[#0D0D0D]'
                        : 'text-[#0D0D0D]'
                      : 'bg-[#151515]/90 text-[#C8C0B4] hover:text-[#FAF8F5] border border-[#FAF8F5]/14'
                  }`}
                >
                  {active && !simpleMode && (
                    <motion.span
                      layoutId="menu-category-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-[#FF6B00]"
                    />
                  )}
                  <span className="relative z-10">{CATEGORY_LABELS[cat][lang]}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#C8C0B4] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="menu-search"
                name="menu-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isEn
                    ? 'Search broaster, burger, wings, loaded fries...'
                    : 'Buscar broaster, burger, alitas, salchipapas...'
                }
                aria-label={isEn ? 'Search menu' : 'Buscar en el menú'}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#151515]/90 border border-[#FAF8F5]/16 text-sm text-[#FAF8F5] placeholder:text-[#9A9186] focus:border-[#FF6B00] focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => setOnlyFavorites((prev) => !prev)}
              aria-pressed={onlyFavorites}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${
                onlyFavorites
                  ? 'bg-[#F5B700] text-[#0D0D0D] border-[#F5B700]'
                  : 'bg-[#151515]/90 text-[#F5B700] border-[#F5B700]/35 hover:border-[#F5B700]'
              }`}
            >
              {onlyFavorites ? <Check className="w-4 h-4" /> : <Flame className="w-4 h-4" />}
              <span>{isEn ? 'House Favorites Only' : 'Solo Favoritos de la Casa'}</span>
            </button>
          </div>
        </div>

        {/* Menu Plancha Rail */}
        {filtered.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-[#C8C0B4] text-base">
              {isEn
                ? 'No dishes matched your filter. Try clearing the search.'
                : 'No encontramos platos con ese filtro. Prueba limpiando la búsqueda.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCat('Hamburguesas');
                setQuery('');
                setOnlyFavorites(false);
              }}
              className="mt-4 px-4 py-2 rounded-lg bg-[#151515] border border-[#FAF8F5]/20 text-sm font-semibold text-[#FAF8F5] hover:border-[#FF6B00] cursor-pointer"
            >
              {isEn ? 'Show burgers' : 'Ver hamburguesas'}
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#FAF8F5]/12">
            {filtered.map((item, idx) => {
              const activeVariant = getActiveVariant(item);
              const qty = getQtyInCart(item, activeVariant);
              const enData = isEn ? MENU_ITEM_EN[item.id] : undefined;
              const displayName = enData?.name ?? item.name;
              const displayDesc = enData?.description ?? item.description;
              const displayTag = enData?.tag ?? item.tag;
              const displayPrice =
                isEn && item.priceLabel === 'Consultar' ? 'Ask Price' : item.priceLabel;

              return (
                <motion.div
                  key={item.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: simpleMode ? 0.25 : 0.4,
                    delay: simpleMode ? 0 : Math.min(idx * 0.025, 0.16),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="py-4 sm:py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6 hover:bg-[#151515]/75 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl transition-colors"
                >
                  <div className="flex items-start gap-3.5 sm:gap-4 flex-1 min-w-0">
                    {item.image && (
                      <button
                        type="button"
                        onClick={() => onOpenFlyer(item.image!, displayName)}
                        className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden shrink-0 border border-[#FAF8F5]/16 cursor-zoom-in group bg-[#0D0D0D]"
                      >
                        <img
                          src={item.image}
                          alt={displayName}
                          loading="lazy"
                          decoding="async"
                          className={`w-full h-full object-cover ${
                            item.imagePosition ?? 'object-center'
                          } group-hover:scale-105 transition-transform duration-300`}
                        />
                      </button>
                    )}

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display font-bold uppercase text-xl sm:text-2xl text-[#FAF8F5] leading-tight">
                          {displayName}
                        </h3>
                        {displayTag && (
                          <span className="px-2 py-0.5 rounded bg-[#FF6B00]/18 text-[#FF8C38] text-xs font-semibold">
                            {displayTag}
                          </span>
                        )}
                        {item.houseFavorite && (
                          <span className="px-2 py-0.5 rounded bg-[#F5B700]/18 text-[#F5B700] text-xs font-semibold">
                            {isEn ? 'Recommended' : 'Recomendado'}
                          </span>
                        )}
                      </div>

                      <p className="mt-1 text-sm text-[#C8C0B4] max-w-2xl leading-relaxed">
                        {displayDesc}
                      </p>

                      {item.variants && item.variants.length > 0 && (
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          {item.variants.map((variant) => {
                            const isSelected = activeVariant === variant;
                            const variantLabel = enData?.variants?.[variant] ?? variant;
                            return (
                              <button
                                key={variant}
                                type="button"
                                onClick={() =>
                                  setSelectedVariants((prev) => ({ ...prev, [item.id]: variant }))
                                }
                                className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                                  isSelected
                                    ? 'bg-[#FAF8F5] text-[#0D0D0D]'
                                    : 'bg-[#151515] text-[#C8C0B4] border border-[#FAF8F5]/14 hover:text-[#FAF8F5]'
                                }`}
                              >
                                {variantLabel}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Price Ticket & Order Action */}
                  <div className="flex items-center justify-between md:justify-end gap-4 shrink-0 pl-0 sm:pl-2">
                    <div className="text-left md:text-right">
                      <span
                        className={`font-display font-extrabold text-2xl tabular-nums ${
                          item.numericPrice !== null ? 'text-[#F5B700]' : 'text-[#FAF8F5]'
                        }`}
                      >
                        {displayPrice}
                      </span>
                      <p className="text-[11px] text-[#9A9186] uppercase tracking-wide">
                        {CATEGORY_LABELS[item.category][lang]}
                      </p>
                    </div>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => onAdd(item, activeVariant)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#FF6B00] hover:bg-[#E05600] active:scale-95 text-[#0D0D0D] font-bold text-sm transition-all cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        <span>{isEn ? 'Add' : 'Agregar'}</span>
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-1 rounded-lg bg-[#1E1A17] border border-[#FF6B00]/50 p-1">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, activeVariant, -1)}
                          aria-label={`Quitar uno de ${item.name}`}
                          className="p-1.5 rounded hover:bg-[#FF6B00] hover:text-[#0D0D0D] text-[#FAF8F5] transition-colors cursor-pointer"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="tabular-nums min-w-[26px] text-center text-sm font-bold text-[#FAF8F5]">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, activeVariant, 1)}
                          aria-label={`Agregar uno más de ${item.name}`}
                          className="p-1.5 rounded hover:bg-[#FF6B00] hover:text-[#0D0D0D] text-[#FAF8F5] transition-colors cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
