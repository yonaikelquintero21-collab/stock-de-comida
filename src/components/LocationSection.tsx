import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Truck, Phone, Globe } from 'lucide-react';
import { BRAND_INFO } from '../data/menu';
import { useDeviceTier } from '../lib/useDeviceTier';
import { StockLogo } from './StockLogo';
import { CircuitVideoBackground } from './CircuitVideoBackground';
import { useI18n } from '../lib/i18n';

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const LocationSection: React.FC = () => {
  const { tier, reducedMotion } = useDeviceTier();
  const { lang } = useI18n();
  const isEn = lang === 'en';
  const isLow = tier === 'low' || reducedMotion;
  const sectionRef = useRef<HTMLElement | null>(null);

  return (
    <section
      ref={sectionRef}
      id="ubicacion"
      className="relative scroll-mt-28 lg:scroll-mt-20 py-10 sm:py-20 overflow-hidden border-t border-[#FAF8F5]/12 bg-[#080808]"
    >
      <CircuitVideoBackground
        src="/videos/stock-circuit.mp4"
        sectionRef={sectionRef}
        canvasWrapperClassName="absolute inset-y-0 right-0 w-full lg:w-[82%]"
        canvasClassName="w-full h-full object-contain object-right brightness-[0.6] contrast-115 saturate-90 select-none"
        maskStyle={{
          WebkitMaskImage:
            'radial-gradient(ellipse 78% 82% at 62% 50%, #000 32%, rgba(0,0,0,0.65) 58%, transparent 94%)',
          maskImage:
            'radial-gradient(ellipse 78% 82% at 62% 50%, #000 32%, rgba(0,0,0,0.65) 58%, transparent 94%)',
        }}
        overlayStyle={{
          background:
            'linear-gradient(90deg, rgba(8,8,8,0.96) 0%, rgba(8,8,8,0.82) 38%, rgba(8,8,8,0.28) 72%, rgba(8,8,8,0.45) 100%), linear-gradient(180deg, #0D0D0D 0%, rgba(8,8,8,0.12) 18%, rgba(8,8,8,0.15) 82%, #0D0D0D 100%)',
        }}
      />

      <div className="relative z-10 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Left Details */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: isLow ? 0.32 : 0.55, ease: EASE_OUT }}
            className="lg:col-span-7 space-y-6"
          >
            <div>
              <h2 className="font-display font-extrabold uppercase text-4xl sm:text-5xl text-[#FAF8F5] tracking-tight">
                {isEn ? (
                  <>
                    Your Business on <span className="text-[#FF6B00]">STOCK.</span>
                  </>
                ) : (
                  <>
                    Tu Negocio en <span className="text-[#FF6B00]">STOCK.</span>
                  </>
                )}
              </h2>
              <p className="mt-2 text-[#C8C0B4] text-sm sm:text-base max-w-xl">
                {isEn
                  ? 'Want a website like this for your restaurant or food brand? Visit our official site or call us directly.'
                  : '¿Quieres una página web así para tu restaurante o negocio? Visita nuestro sitio oficial o contáctanos por teléfono.'}
              </p>
            </div>

            <div className="divide-y divide-[#FAF8F5]/14 border-t border-b border-[#FAF8F5]/14 bg-[#0D0D0D]/60 rounded-xl px-4">
              <div className="py-4 flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display font-bold uppercase text-xl text-[#FAF8F5]">
                    {isEn ? 'Full Customization' : 'Personalización Total'}
                  </h3>
                  <p className="text-sm text-[#C8C0B4] mt-0.5">
                    {isEn
                      ? 'We tailor this website with your brand name, logo, exact address, menu, and local currency pricing.'
                      : BRAND_INFO.locationDetail}
                  </p>
                </div>
              </div>

              <div className="py-4 flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display font-bold uppercase text-xl text-[#FAF8F5]">
                    {isEn
                      ? `Configurable Hours · ${BRAND_INFO.hoursPrimary}`
                      : `Horarios Configurables · ${BRAND_INFO.hoursPrimary}`}
                  </h3>
                  <p className="text-sm text-[#C8C0B4] mt-0.5">
                    {isEn
                      ? 'Sample schedule configurable to your venue: daily service, scheduled deliveries, or pre-orders.'
                      : BRAND_INFO.hoursNote}
                  </p>
                </div>
              </div>

              <div className="py-4 flex items-start gap-4">
                <Truck className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display font-bold uppercase text-xl text-[#FAF8F5]">
                    {isEn ? 'Delivery & Online Ordering' : 'Delivery y Pedidos Online'}
                  </h3>
                  <p className="text-sm text-[#C8C0B4] mt-0.5">
                    {isEn
                      ? 'Direct WhatsApp ordering with delivery zones, opening hours, and payment methods tailored to your city.'
                      : BRAND_INFO.deliveryInfo}
                  </p>
                </div>
              </div>

              <div className="py-4 grid sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#F5B700] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display font-bold uppercase text-lg text-[#FAF8F5]">
                      {isEn ? 'Phone' : 'Teléfono'}
                    </h3>
                    <a
                      href={`tel:+${BRAND_INFO.phoneRaw}`}
                      className="text-sm text-[#F5B700] hover:underline tabular-nums"
                    >
                      {BRAND_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe className="w-5 h-5 text-[#F5B700] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <h3 className="font-display font-bold uppercase text-lg text-[#FAF8F5]">
                      {isEn ? 'Official Website' : 'Sitio Web Oficial'}
                    </h3>
                    <a
                      href={BRAND_INFO.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#F5B700] hover:underline break-all"
                    >
                      {BRAND_INFO.websiteLabel}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={BRAND_INFO.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#FAF8F5]/20 bg-[#151515]/90 hover:border-[#F5B700] text-[#FAF8F5] font-semibold text-sm transition-colors"
              >
                <Globe className="w-4 h-4 text-[#F5B700]" />
                <span>soy-stock.com</span>
              </a>
            </div>
          </motion.div>

          {/* Right Dark-Themed Burger Showcase with Compact STOCK. Badge */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: isLow ? 0.32 : 0.6, delay: 0.08, ease: EASE_OUT }}
            className="lg:col-span-5 flex items-center justify-center"
          >
            <div className="relative w-full max-w-[380px] aspect-[4/3] sm:aspect-square rounded-3xl bg-[#050505] border border-[#FF6B00]/30 shadow-[0_24px_60px_rgba(0,0,0,0.9)] overflow-hidden">
              <img
                src="/images/stock-night-burger.jpg"
                alt="Hamburguesa gourmet sobre fondo oscuro — Demo STOCK."
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center brightness-95 contrast-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, rgba(5,5,5,0) 48%, rgba(5,5,5,0.78) 100%), linear-gradient(180deg, rgba(5,5,5,0.25) 0%, rgba(5,5,5,0) 30%, rgba(5,5,5,0.85) 100%)',
                }}
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#050505]/90 border border-[#FF6B00]/40">
                  <StockLogo className="w-5 h-5 shrink-0" />
                  <span className="font-display font-extrabold uppercase tracking-wider text-xs text-[#FAF8F5]">
                    STOCK<span className="text-[#FF6B00]">.</span>
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-[#050505]/90 border border-[#F5B700]/30 text-[11px] font-semibold text-[#F5B700]">
                  Fast Food Web
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
