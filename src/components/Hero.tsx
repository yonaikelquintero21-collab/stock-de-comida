import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, MapPin, Clock, Truck, Plus, MessageCircle, Gift } from 'lucide-react';
import { BRAND_INFO } from '../data/menu';
import { useDeviceTier } from '../lib/useDeviceTier';

interface HeroProps {
  onQuickAddClassic: () => void;
}

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const Hero: React.FC<HeroProps> = ({ onQuickAddClassic }) => {
  const { tier, reducedMotion } = useDeviceTier();
  const isLow = tier === 'low';

  const facts = [
    { icon: MapPin, text: BRAND_INFO.locationShort, gold: false },
    { icon: Truck, text: 'Pedidos directos a tu WhatsApp', gold: false },
    { icon: Gift, text: 'Combos, Promos & Cajitas Sorpresas', gold: true },
    { icon: Clock, text: `Horario demo: ${BRAND_INFO.hoursPrimary}`, gold: false },
  ];

  return (
    <section
      id="inicio"
      className="relative min-h-[90svh] flex flex-col justify-end pt-28 pb-8 sm:pb-12 overflow-hidden bg-[#0D0D0D]"
    >
      {/* Full-bleed crisp studio burger background */}
      <motion.div
        initial={reducedMotion ? false : { scale: isLow ? 1.03 : 1.06, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: isLow ? 0.6 : 1.2, ease: EASE_OUT }}
        className="absolute inset-0"
      >
        <img
          src="/images/hero-bg.jpg"
          alt="Hamburguesa doble con queso fundido, tocino y papitas — Demo STOCK."
          decoding="async"
          className="w-full h-full object-cover object-[70%_center] sm:object-right"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(13,13,13,0.94) 0%, rgba(13,13,13,0.78) 42%, rgba(13,13,13,0.12) 76%, rgba(13,13,13,0.05) 100%), linear-gradient(180deg, rgba(13,13,13,0.6) 0%, rgba(13,13,13,0.06) 45%, rgba(13,13,13,0.96) 100%)',
          }}
        />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          {/* Primary Typography & Staggered Entrance */}
          <div className="lg:col-span-7 space-y-5">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: isLow ? 0.3 : 0.45, delay: 0.04, ease: EASE_OUT }}
              className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#19120C]/90 border border-[#FF6B00]/45 text-xs font-semibold text-[#FAF8F5]"
            >
              <span className={`w-2 h-2 rounded-full bg-[#FF6B00] ${reducedMotion ? '' : 'animate-pulse'}`} />
              <span>{BRAND_INFO.slogan} · {BRAND_INFO.websiteLabel}</span>
            </motion.div>

            <h1 className="font-display font-extrabold uppercase tracking-tight leading-[0.88] text-[clamp(3.6rem,9.5vw,6.2rem)] text-[#FAF8F5] flex flex-wrap gap-x-4">
              <span className="overflow-hidden inline-block">
                <motion.span
                  initial={reducedMotion ? false : { y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: isLow ? 0.4 : 0.65, delay: 0.08, ease: EASE_OUT }}
                  className="inline-block"
                >
                  STOCK
                </motion.span>
              </span>
              <span className="overflow-hidden inline-block">
                <motion.span
                  initial={reducedMotion ? false : { y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: isLow ? 0.4 : 0.65, delay: 0.16, ease: EASE_OUT }}
                  className="inline-block text-[#FF6B00]"
                >
                  BURGER
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: isLow ? 0.35 : 0.55, delay: 0.22, ease: EASE_OUT }}
              className="max-w-xl text-base sm:text-xl text-[#EAE4DC] leading-relaxed font-normal"
            >
              Página web profesional para{' '}
              <strong className="font-semibold text-[#FAF8F5]">
                hamburgueserías, fast food y restaurantes
              </strong>
              . Broaster, hamburguesas, salchipapas, alitas mixtas, frappes y{' '}
              <span className="text-[#F5B700] font-semibold">pedidos al instante por WhatsApp</span>.
            </motion.p>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: isLow ? 0.35 : 0.55, delay: 0.3, ease: EASE_OUT }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#menu"
                className="inline-flex items-center gap-2.5 px-5 sm:px-6 py-3.5 rounded-lg bg-[#FF6B00] hover:bg-[#E05600] active:scale-[0.98] text-[#0D0D0D] font-bold text-sm sm:text-base transition-all"
              >
                <span>Ver Menú y Armar Pedido</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <a
                href={BRAND_INFO.whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 pl-2.5 pr-4 sm:pr-5 py-2.5 rounded-lg border border-[#FF6B00]/60 bg-[#19120C]/95 hover:border-[#F5B700] hover:bg-[#231910] active:scale-[0.98] text-[#FAF8F5] font-semibold text-sm sm:text-base transition-all"
              >
                <span className="w-7 h-7 rounded-md bg-gradient-to-br from-[#FF6B00] to-[#F5B700] text-[#0D0D0D] inline-flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </span>
                <span>Pedir por WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onQuickAddClassic}
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-lg border border-[#F5B700]/45 bg-[#151515]/90 hover:bg-[#F5B700] hover:text-[#0D0D0D] active:scale-[0.98] text-[#F5B700] font-semibold text-sm transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Hamburguesa Clásica</span>
              </button>
            </motion.div>
          </div>

          {/* Compact Specialty Pill */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: isLow ? 0.35 : 0.6, delay: 0.38, ease: EASE_OUT }}
            className="lg:col-span-5 hidden lg:flex justify-end"
          >
            <a
              href="#especialidades"
              className="group inline-flex items-center gap-3.5 p-2.5 pr-5 rounded-xl bg-[#151515]/90 border border-[#FAF8F5]/18 hover:border-[#F5B700]/70 transition-colors shadow-[0_18px_40px_rgba(0,0,0,0.75)]"
            >
              <img
                src="/images/luxbur-cover.jpg"
                alt="Alitas Mixtas con Tacacho — Especialidad Demo"
                decoding="async"
                className="w-16 h-16 rounded-lg object-cover shrink-0"
              />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#F5B700]">
                  Especialidad de la Casa
                </p>
                <p className="font-display font-bold uppercase text-xl text-[#FAF8F5] group-hover:text-[#FF6B00] transition-colors leading-tight">
                  Alitas Mixtas con Tacacho
                </p>
                <p className="text-xs text-[#C8C0B4] mt-0.5">
                  Delivery · {BRAND_INFO.phoneDisplay}
                </p>
              </div>
            </a>
          </motion.div>
        </div>

        {/* Grounded Fact Rail */}
        <div className="mt-8 pt-5 border-t border-[#FAF8F5]/16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 text-sm">
          {facts.map((fact, idx) => {
            const Icon = fact.icon;
            return (
              <div
                key={fact.text}
                className="flex items-center gap-3 text-[#EAE4DC]"
              >
                <Icon className={`w-4 h-4 shrink-0 ${fact.gold ? 'text-[#F5B700]' : 'text-[#FF6B00]'}`} />
                <span className={idx >= 2 ? 'tabular-nums' : undefined}>{fact.text}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
