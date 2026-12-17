import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Truck, Phone, Globe, MessageCircle } from 'lucide-react';
import { BRAND_INFO } from '../data/menu';
import { useDeviceTier } from '../lib/useDeviceTier';
import { StockLogo } from './StockLogo';

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const LocationSection: React.FC = () => {
  const { tier, reducedMotion } = useDeviceTier();
  const isLow = tier === 'low' || reducedMotion;

  return (
    <section
      id="ubicacion"
      className="relative scroll-mt-20 py-12 sm:py-20 overflow-hidden border-t border-[#FAF8F5]/12"
    >
      {/* Nocturnal Food-Truck Stage Background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <img
          src="/images/location-truck-bg.jpg"
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center opacity-55"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(13,13,13,0.95) 0%, rgba(13,13,13,0.84) 55%, rgba(13,13,13,0.72) 100%), linear-gradient(180deg, #0D0D0D 0%, rgba(13,13,13,0.2) 22%, rgba(13,13,13,0.25) 78%, #0D0D0D 100%)',
          }}
        />
      </div>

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
                Tu Negocio en <span className="text-[#FF6B00]">STOCK.</span>
              </h2>
              <p className="mt-2 text-[#C8C0B4] text-sm sm:text-base max-w-xl">
                ¿Quieres una página web así para tu restaurante o negocio? Contáctanos por WhatsApp o visita nuestro sitio oficial.
              </p>
            </div>

            <div className="divide-y divide-[#FAF8F5]/14 border-t border-b border-[#FAF8F5]/14 bg-[#0D0D0D]/60 rounded-xl px-4">
              <div className="py-4 flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display font-bold uppercase text-xl text-[#FAF8F5]">
                    Personalización Total
                  </h3>
                  <p className="text-sm text-[#C8C0B4] mt-0.5">{BRAND_INFO.locationDetail}</p>
                </div>
              </div>

              <div className="py-4 flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display font-bold uppercase text-xl text-[#FAF8F5]">
                    Horarios Configurables · {BRAND_INFO.hoursPrimary}
                  </h3>
                  <p className="text-sm text-[#C8C0B4] mt-0.5">{BRAND_INFO.hoursNote}</p>
                </div>
              </div>

              <div className="py-4 flex items-start gap-4">
                <Truck className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display font-bold uppercase text-xl text-[#FAF8F5]">
                    Delivery y Pedidos Online
                  </h3>
                  <p className="text-sm text-[#C8C0B4] mt-0.5">{BRAND_INFO.deliveryInfo}</p>
                </div>
              </div>

              <div className="py-4 grid sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#F5B700] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display font-bold uppercase text-lg text-[#FAF8F5]">
                      Teléfono / WhatsApp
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
                      Sitio Web Oficial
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
              <motion.a
                href={BRAND_INFO.whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={isLow ? undefined : { y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2.5 pl-2.5 pr-5 py-2.5 rounded-lg border border-[#FF6B00]/65 bg-[#19120C] hover:border-[#F5B700] hover:bg-[#231910] hover:shadow-[0_0_24px_rgba(255,107,0,0.28)] text-[#FAF8F5] font-bold text-sm transition-all"
              >
                <span className="w-7 h-7 rounded-md bg-gradient-to-br from-[#FF6B00] to-[#F5B700] text-[#0D0D0D] inline-flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </span>
                <span>Cotizar por WhatsApp</span>
              </motion.a>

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

          {/* Right Continuous Circuit Video Showcase */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: isLow ? 0.32 : 0.6, delay: 0.08, ease: EASE_OUT }}
            className="lg:col-span-5 flex items-center justify-center"
          >
            <div className="relative w-full aspect-video rounded-2xl bg-[#090909] border border-[#FF6B00]/35 shadow-[0_24px_60px_rgba(0,0,0,0.85),0_0_40px_rgba(255,107,0,0.14)] overflow-hidden">
              <video
                src="/videos/stock-circuit.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                disablePictureInPicture
                aria-hidden="true"
                className="w-full h-full object-contain bg-black pointer-events-none select-none"
              />
              {/* Warm burger-palette vignette & rim shading */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(13,13,13,0) 54%, rgba(13,13,13,0.72) 100%), linear-gradient(180deg, rgba(13,13,13,0.35) 0%, rgba(13,13,13,0) 22%, rgba(13,13,13,0) 76%, rgba(13,13,13,0.65) 100%)',
                }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-[#F5B700]/20 rounded-2xl"
              />
              <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#0D0D0D]/80 border border-[#FF6B00]/35 backdrop-blur-sm">
                  <StockLogo className="w-5 h-5 shrink-0" />
                  <span className="font-display font-bold uppercase tracking-wider text-xs text-[#FAF8F5]">
                    STOCK<span className="text-[#FF6B00]">.</span>
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-[#0D0D0D]/80 border border-[#F5B700]/30 text-[11px] font-semibold text-[#F5B700] backdrop-blur-sm">
                  Demo Activa
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
