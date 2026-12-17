import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Truck, Phone, Globe, MessageCircle } from 'lucide-react';
import { BRAND_INFO } from '../data/menu';
import { useDeviceTier } from '../lib/useDeviceTier';
import { StockLogo } from './StockLogo';

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const LocationSection: React.FC = () => {
  const { tier, reducedMotion } = useDeviceTier();
  const isLow = tier === 'low' || reducedMotion;
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;

    const renderFrame = () => {
      if (isVisible && video.readyState >= 2) {
        if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
          canvas.width = video.videoWidth || 1280;
          canvas.height = video.videoHeight || 720;
        }
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      }
      rafId = requestAnimationFrame(renderFrame);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          video.play().catch(() => {});
        }
      },
      { threshold: 0.05 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    video.play().catch(() => {});
    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="ubicacion"
      className="relative scroll-mt-20 py-12 sm:py-20 overflow-hidden border-t border-[#FAF8F5]/12 bg-[#080808]"
    >
      {/* Hidden source video (0x0 so browser/extension video overlay buttons never appear) */}
      <video
        ref={videoRef}
        src="/videos/stock-circuit.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        tabIndex={-1}
        aria-hidden="true"
        onEnded={(e) => {
          e.currentTarget.currentTime = 0;
          void e.currentTarget.play();
        }}
        className="sr-only w-0 h-0 opacity-0 pointer-events-none"
      />

      {/* Right-aligned, feathered nocturnal video canvas (no hard edges or lines) */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden bg-[#080808]"
        aria-hidden="true"
      >
        <div
          className="absolute inset-y-0 right-0 w-full lg:w-[82%]"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 78% 82% at 62% 50%, #000 32%, rgba(0,0,0,0.65) 58%, transparent 94%)',
            maskImage:
              'radial-gradient(ellipse 78% 82% at 62% 50%, #000 32%, rgba(0,0,0,0.65) 58%, transparent 94%)',
          }}
        >
          <canvas
            ref={canvasRef}
            className="w-full h-full object-contain object-right brightness-[0.6] contrast-115 saturate-90 select-none"
          />
        </div>

        {/* Seamless dark night shading blending smoothly with the page */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(8,8,8,0.96) 0%, rgba(8,8,8,0.82) 38%, rgba(8,8,8,0.28) 72%, rgba(8,8,8,0.45) 100%), linear-gradient(180deg, #0D0D0D 0%, rgba(8,8,8,0.12) 18%, rgba(8,8,8,0.15) 82%, #0D0D0D 100%)',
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

          {/* Right Dark-Themed Burger Showcase with Compact STOCK. Badge */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: isLow ? 0.32 : 0.6, delay: 0.08, ease: EASE_OUT }}
            className="lg:col-span-5 flex items-center justify-center"
          >
            <div className="relative w-full max-w-[380px] aspect-[4/5] sm:aspect-square rounded-3xl bg-[#050505] border border-[#FF6B00]/30 shadow-[0_24px_60px_rgba(0,0,0,0.9)] overflow-hidden">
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
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#050505]/85 border border-[#FF6B00]/40 backdrop-blur-sm">
                  <StockLogo className="w-5 h-5 shrink-0" />
                  <span className="font-display font-extrabold uppercase tracking-wider text-xs text-[#FAF8F5]">
                    STOCK<span className="text-[#FF6B00]">.</span>
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-[#050505]/85 border border-[#F5B700]/30 text-[11px] font-semibold text-[#F5B700] backdrop-blur-sm">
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
