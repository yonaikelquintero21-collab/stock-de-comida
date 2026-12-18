import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Flame, Sparkles, ExternalLink, Check, ShoppingBag } from 'lucide-react';
import { FEATURED_NINE_ITEMS, MENU_ITEMS, type MenuItem } from '../data/menu';
import type { CartEntry } from './MenuSection';
import { AnimatedBurger } from './AnimatedBurger';
import { useDeviceTier } from '../lib/useDeviceTier';
import { FEATURED_NINE_EN, useI18n } from '../lib/i18n';

interface PromosSectionProps {
  cart: CartEntry[];
  onAddToCart: (item: MenuItem) => void;
  onSelectFeaturedItem: (item: MenuItem) => void;
  onOpenFlyer: (src: string, title: string) => void;
  onOpenCart: () => void;
}

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const PromosSection: React.FC<PromosSectionProps> = ({
  cart,
  onAddToCart,
  onSelectFeaturedItem,
  onOpenFlyer,
  onOpenCart,
}) => {
  const { tier, reducedMotion } = useDeviceTier();
  const { lang } = useI18n();
  const isLow = tier === 'low' || reducedMotion;
  const isEn = lang === 'en';

  const alitasTacacho = MENU_ITEMS.find((m) => m.id === 'promo-alitas-tacacho')!;
  const comboPana = MENU_ITEMS.find((m) => m.id === 'combo-pana')!;
  const comboDos = MENU_ITEMS.find((m) => m.id === 'combo-para-dos')!;

  const getQtyById = (menuItemId: string) =>
    cart
      .filter((c) => c.item.id === menuItemId)
      .reduce((acc, c) => acc + c.quantity, 0);

  return (
    <section id="promos" className="scroll-mt-28 lg:scroll-mt-20 py-10 sm:py-20 px-4 sm:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
        <div>
          <h2 className="font-display font-extrabold uppercase text-4xl sm:text-5xl text-[#FAF8F5] tracking-tight">
            {isEn ? (
              <>
                House Combos &amp; <span className="text-[#FF6B00]">Specialties</span>
              </>
            ) : (
              <>
                Combos de la Casa y <span className="text-[#FF6B00]">Especialidades</span>
              </>
            )}
          </h2>
          <p className="mt-2 text-[#C8C0B4] max-w-2xl text-sm sm:text-base">
            {isEn
              ? 'Demo menu favorites: mixed wings with tacacho, shareable combos, and custom surprise gift boxes.'
              : 'Especialidades de la carta demo: alitas mixtas con tacacho, combos para compartir y cajitas sorpresas por encargo.'}
          </p>
        </div>
        <a
          href="#menu"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5B700] hover:text-[#FAF8F5] transition-colors"
        >
          <span>{isEn ? 'Go to full menu' : 'Ir al menú completo'}</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      {/* Asymmetric Feature Grid */}
      <div className="grid lg:grid-cols-12 gap-5 sm:gap-6">
        {/* Main Spotlight: Alitas Mixtas con Tacacho */}
        <motion.article
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: isLow ? 0.3 : 0.55, ease: EASE_OUT }}
          className="lg:col-span-7 rounded-2xl overflow-hidden bg-[#151515] border border-[#FAF8F5]/12 hover:border-[#FF6B00]/45 transition-colors flex flex-col justify-between"
        >
          <div className="grid sm:grid-cols-12 h-full">
            <button
              type="button"
              onClick={() =>
                onOpenFlyer('/images/luxbur-cover.jpg', 'Alitas Mixtas con Tacacho — Especialidad')
              }
              className="sm:col-span-6 relative h-56 sm:h-auto sm:min-h-[260px] overflow-hidden cursor-zoom-in group text-left bg-[#0D0D0D]"
            >
              <img
                src="/images/luxbur-cover.jpg"
                alt="Alitas Mixtas con Tacacho"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </button>

            <div className="sm:col-span-6 p-5 sm:p-6 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                    <Flame className="w-4 h-4" />
                    {isEn ? 'House Specialty' : 'Especialidad de la Casa'}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wide text-[#F5B700]">
                    {isEn ? 'Ask Price' : 'Consultar'}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display font-bold uppercase text-2xl sm:text-3xl text-[#FAF8F5]">
                  {isEn ? 'Mixed Wings with Tacacho' : 'Alitas Mixtas con Tacacho'}
                </h3>

                <ul className="mt-3.5 space-y-1.5 text-sm text-[#C8C0B4]">
                  <li>• {isEn ? 'Crispy, BBQ, or Acevichada glazed wings' : 'Alitas crujientes, BBQ o acevichadas'}</li>
                  <li>• {isEn ? 'Freshly prepared golden tacacho' : 'Tacacho dorado recién preparado'}</li>
                  <li>• {isEn ? 'Fresh salad and signature house sauces' : 'Ensalada fresca y salsas de la casa'}</li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onAddToCart(alitasTacacho)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#FF6B00] hover:bg-[#E05600] active:scale-[0.98] text-[#0D0D0D] font-bold text-sm transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{isEn ? 'Add to Order' : 'Agregar al Pedido'}</span>
              </button>
            </div>
          </div>
        </motion.article>

        {/* Right Stack: Combo Familiar & Combo Para Dos */}
        <div className="lg:col-span-5 flex flex-col gap-5 sm:gap-6">
          <motion.article
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: isLow ? 0.3 : 0.55, delay: isLow ? 0.04 : 0.08, ease: EASE_OUT }}
            className="rounded-2xl overflow-hidden bg-[#151515] border border-[#FAF8F5]/12 hover:border-[#FF6B00]/45 transition-colors p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-stretch"
          >
            <img
              src="/images/combo-pana-hd.jpg"
              alt="Combo Familiar de Hot Dogs con papas fritas y gaseosa"
              loading="lazy"
              decoding="async"
              className="w-full sm:w-36 h-44 sm:h-auto rounded-xl object-cover shrink-0 bg-[#0D0D0D]"
            />
            <div className="flex-1 flex flex-col justify-between gap-3.5">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display font-bold uppercase text-2xl text-[#FAF8F5]">
                    {isEn ? 'Family Combo' : 'Combo Familiar'}
                  </h3>
                  <span className="text-xs font-semibold uppercase tracking-wide text-[#F5B700]">
                    {isEn ? 'Ask Price' : 'Consultar'}
                  </span>
                </div>
                <p className="mt-1 text-sm text-[#C8C0B4]">
                  {isEn
                    ? 'Hot dogs with grated cheese, shoestring fries & sauces + french fries and ice-cold soda.'
                    : 'Hot dogs con queso rallado, papitas y salsas + papas fritas y gaseosa helada.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onAddToCart(comboPana)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#1E1A17] hover:bg-[#FF6B00] active:scale-[0.98] text-[#FAF8F5] hover:text-[#0D0D0D] border border-[#FF6B00]/45 font-bold text-xs sm:text-sm transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{isEn ? 'Add Combo' : 'Agregar Combo'}</span>
              </button>
            </div>
          </motion.article>

          <motion.article
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: isLow ? 0.3 : 0.55, delay: isLow ? 0.08 : 0.14, ease: EASE_OUT }}
            className="rounded-2xl overflow-hidden bg-[#151515] border border-[#FAF8F5]/12 hover:border-[#F5B700]/45 transition-colors p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-stretch"
          >
            <img
              src="/images/combo-para-dos-hd.jpg"
              alt="Combo Para Dos con hamburguesas, papas fritas y bebidas"
              loading="lazy"
              decoding="async"
              className="w-full sm:w-36 h-44 sm:h-auto rounded-xl object-cover shrink-0 bg-[#0D0D0D]"
            />
            <div className="flex-1 flex flex-col justify-between gap-3.5">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display font-bold uppercase text-2xl text-[#FAF8F5]">
                    {isEn ? 'Combo for Two' : 'Combo Para Dos'}
                  </h3>
                  <span className="text-xs font-semibold uppercase tracking-wide text-[#F5B700]">
                    {isEn ? 'Ask Price' : 'Consultar'}
                  </span>
                </div>
                <p className="mt-1 text-sm text-[#C8C0B4]">
                  {isEn
                    ? 'Burgers, Crispy Broaster, or Club Sandwich served with fries and cold drinks.'
                    : 'Hamburguesas, Broaster o Club Sándwich con papas fritas y bebidas.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onAddToCart(comboDos)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#1E1A17] hover:bg-[#F5B700] active:scale-[0.98] text-[#FAF8F5] hover:text-[#0D0D0D] border border-[#FAF8F5]/20 font-bold text-xs sm:text-sm transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{isEn ? 'Add Combo for Two' : 'Agregar Combo Para Dos'}</span>
              </button>
            </div>
          </motion.article>
        </div>
      </div>

      {/* Interactive House Favorites Band with Real Layered Animated Burger */}
      <div
        id="especialidades"
        className="scroll-mt-28 lg:scroll-mt-24 mt-8 sm:mt-10 rounded-2xl bg-[#151515]/95 border border-[#F5B700]/35 overflow-hidden grid lg:grid-cols-12 items-center"
      >
        <div className="lg:col-span-7 p-5 sm:p-8 flex flex-col justify-center gap-5">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5B700] text-[#0D0D0D] text-xs font-extrabold uppercase tracking-wide">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isEn ? 'Top Ordered at STOCK.' : 'Lo Más Pedido en STOCK.'}</span>
            </div>
            <h3 className="mt-3.5 font-display font-extrabold uppercase text-3xl sm:text-4xl text-[#FAF8F5]">
              {isEn ? 'Build your order in a tap' : 'Arma tu pedido al toque'}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-[#C8C0B4]">
              {isEn
                ? 'Tap any of our house favorites to add it straight to your order and send it whenever you are ready.'
                : 'Toca cualquiera de nuestras especialidades para sumarla directo a tu comanda y enviarla cuando estés listo.'}
            </p>
          </div>

          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-3 gap-2.5">
            {FEATURED_NINE_ITEMS.map((entry) => {
              const matchedItem = MENU_ITEMS.find((m) => m.id === entry.menuItemId);
              const qty = getQtyById(entry.menuItemId);
              const enData = isEn ? FEATURED_NINE_EN[entry.menuItemId] : undefined;

              return (
                <button
                  key={entry.name}
                  type="button"
                  onClick={() => {
                    if (matchedItem) onSelectFeaturedItem(matchedItem);
                  }}
                  className={`group text-left px-3 py-2.5 rounded-lg border transition-all cursor-pointer active:scale-[0.98] ${
                    qty > 0
                      ? 'bg-[#1E1A17] border-[#F5B700] text-[#FAF8F5]'
                      : 'bg-[#0D0D0D]/90 border-[#FAF8F5]/12 hover:border-[#FF6B00] hover:bg-[#19120C]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display font-bold uppercase text-base text-[#FAF8F5] group-hover:text-[#FF6B00] transition-colors leading-tight">
                      {enData?.name ?? entry.name}
                    </p>
                    {qty > 0 ? (
                      <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#F5B700] tabular-nums">
                        <Check className="w-3 h-3" />
                        {qty}
                      </span>
                    ) : (
                      <Plus className="w-3.5 h-3.5 text-[#FF6B00] opacity-80 group-hover:opacity-100 shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-[#C8C0B4] mt-0.5">{enData?.note ?? entry.note}</p>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F5B700] hover:bg-[#E0A800] active:scale-[0.98] text-[#0D0D0D] font-bold text-xs sm:text-sm transition-all cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{isEn ? 'Open Your Order' : 'Abrir Tu Comanda'}</span>
            </button>
            <a
              href="#menu"
              className="text-xs sm:text-sm font-semibold text-[#C8C0B4] hover:text-[#FAF8F5] underline underline-offset-4"
            >
              {isEn ? 'View details in menu' : 'Ver detalles en el menú'}
            </a>
          </div>
        </div>

        {/* Interactive Real 5-Layer Animated Burger */}
        <div className="lg:col-span-5 relative flex items-center justify-center border-t lg:border-t-0 lg:border-l border-[#FAF8F5]/12 bg-[#0D0D0D]/60">
          <AnimatedBurger tier={tier} reducedMotion={reducedMotion} />
        </div>
      </div>
    </section>
  );
};
