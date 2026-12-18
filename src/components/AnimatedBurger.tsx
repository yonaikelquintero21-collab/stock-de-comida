import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers } from 'lucide-react';
import type { DeviceTier } from '../lib/useDeviceTier';
import { useI18n } from '../lib/i18n';

interface AnimatedBurgerProps {
  tier: DeviceTier;
  reducedMotion: boolean;
}

const SPRING = { type: 'spring' as const, stiffness: 210, damping: 21 };

const LAYERS = [
  {
    src: '/images/burger-layers/layer-5-bottom-bun.webp',
    alt: 'Pan inferior y pepinillos',
    expandedY: 32,
    idleY: [0, 3, 0],
    delay: 0.2,
    zIndex: 10,
  },
  {
    src: '/images/burger-layers/layer-4-patty-2.webp',
    alt: 'Carne inferior, tocineta y queso derretido',
    expandedY: 16,
    idleY: [0, 1.5, 0],
    delay: 0.15,
    zIndex: 20,
  },
  {
    src: '/images/burger-layers/layer-3-patty-1.webp',
    alt: 'Carne principal y cheddar fundido',
    expandedY: 0,
    idleY: [0, 0, 0],
    delay: 0.1,
    zIndex: 30,
  },
  {
    src: '/images/burger-layers/layer-2-veggies.webp',
    alt: 'Lechuga fresca y tomate',
    expandedY: -18,
    idleY: [0, -2, 0],
    delay: 0.05,
    zIndex: 40,
  },
  {
    src: '/images/burger-layers/layer-1-top-bun.webp',
    alt: 'Pan superior artesanal con ajonjolí',
    expandedY: -36,
    idleY: [0, -4, 0],
    delay: 0,
    zIndex: 50,
  },
];

export const AnimatedBurger: React.FC<AnimatedBurgerProps> = ({ tier, reducedMotion }) => {
  const [pinned, setPinned] = useState(false);
  const [hovered, setHovered] = useState(false);
  const { lang } = useI18n();
  const expanded = pinned || hovered;
  const allowIdle = !reducedMotion;
  const idleDuration = tier === 'low' ? 4.4 : 3.4;

  return (
    <div className="relative w-full flex flex-col items-center justify-center py-6 px-4 select-none overflow-hidden">
      {/* Subtle warm radial glow directly behind the real burger (zero rectangular box) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(255,107,0,0.22) 0%, rgba(245,183,0,0.10) 38%, rgba(13,13,13,0) 70%)',
        }}
      />

      <button
        type="button"
        onClick={() => {
          setPinned((prev) => {
            const next = !prev;
            if (!next) setHovered(false);
            return next;
          });
        }}
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse' && tier === 'high') setHovered(true);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse') setHovered(false);
        }}
        aria-pressed={expanded}
        aria-label={
          expanded
            ? 'Juntar capas de la hamburguesa real'
            : 'Separar capas de la hamburguesa real'
        }
        className="relative z-10 w-full max-w-[270px] sm:max-w-[300px] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F5B700] rounded-2xl py-6"
      >
        <div className="relative w-full aspect-[527/597]">
          {/* Soft floor shadow beneath the real floating burger */}
          <motion.div
            aria-hidden="true"
            className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-[72%] h-5 rounded-full bg-black/70 blur-sm"
            animate={
              expanded
                ? { scaleX: 0.86, opacity: 0.45 }
                : allowIdle
                  ? { scaleX: [0.96, 1.04, 0.96], opacity: [0.65, 0.5, 0.65] }
                  : { scaleX: 1, opacity: 0.6 }
            }
            transition={
              expanded
                ? SPRING
                : { duration: idleDuration, repeat: Infinity, ease: 'easeInOut' }
            }
          />

          {/* Orbiting STOCK. golden badges */}
          <motion.div
            aria-hidden="true"
            animate={allowIdle ? { y: [-5, 5, -5] } : undefined}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[14%] -left-3 w-8 h-8 rounded-full bg-[#F5B700] text-[#0D0D0D] font-extrabold text-xs flex items-center justify-center shadow-[0_4px_16px_rgba(245,183,0,0.45)] z-[60]"
          >
            S.
          </motion.div>
          <motion.div
            aria-hidden="true"
            animate={allowIdle ? { y: [5, -5, 5] } : undefined}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[28%] -right-3 w-9 h-9 rounded-full bg-[#FF6B00] text-[#0D0D0D] font-extrabold text-xs flex items-center justify-center shadow-[0_4px_16px_rgba(255,107,0,0.45)] z-[60]"
          >
            HOT
          </motion.div>

          {/* 5 Real Photorealistic Transparent Burger Layers */}
          {LAYERS.map((layer) => (
            <motion.img
              key={layer.src}
              src={layer.src}
              alt={layer.alt}
              width={480}
              height={544}
              decoding="async"
              style={{ zIndex: layer.zIndex }}
              animate={{
                y: expanded ? layer.expandedY : allowIdle ? layer.idleY : 0,
              }}
              transition={
                expanded
                  ? SPRING
                  : {
                      duration: idleDuration,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: layer.delay,
                    }
              }
              className="absolute inset-0 w-full h-full object-contain pointer-events-none drop-shadow-[0_14px_18px_rgba(0,0,0,0.55)]"
            />
          ))}
        </div>
      </button>

      <div className="relative z-10 mt-1 flex items-center gap-2 text-xs font-semibold text-[#F5B700]">
        <Layers className="w-3.5 h-3.5" />
        <span>
          {expanded
            ? lang === 'en'
              ? 'Real layers open · Tap to stack'
              : 'Capas reales abiertas · Toca para armar'
            : lang === 'en'
              ? 'Tap or hover to view real layers'
              : 'Toca o pasa el cursor para ver las capas reales'}
        </span>
      </div>
    </div>
  );
};
