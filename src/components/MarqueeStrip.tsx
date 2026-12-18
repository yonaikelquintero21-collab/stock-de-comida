import React from 'react';
import { Flame } from 'lucide-react';
import { useDeviceTier } from '../lib/useDeviceTier';
import { useI18n } from '../lib/i18n';

const ITEMS_ES = [
  'STOCK. · PÁGINAS WEB & FLYERS',
  'SOY-STOCK.COM · DEMO FAST FOOD',
  'BROASTER · HAMBURGUESAS · SALCHIPAPAS',
  'ALITAS MIXTAS CON TACACHO',
  'CAJITAS SORPRESAS POR PEDIDO',
  'PEDIDOS DIRECTOS POR WHATSAPP',
  'DISEÑO WEB PARA TU RESTAURANTE',
];

const ITEMS_EN = [
  'STOCK. · WEBSITES & FLYERS',
  'SOY-STOCK.COM · FAST FOOD DEMO',
  'BROASTER · BURGERS · LOADED FRIES',
  'MIXED WINGS WITH TACACHO',
  'CUSTOM SURPRISE GIFT BOXES',
  'DIRECT WHATSAPP ORDERING',
  'WEB DESIGN FOR YOUR RESTAURANT',
];

export const MarqueeStrip: React.FC = () => {
  const { reducedMotion } = useDeviceTier();
  const { lang } = useI18n();
  const ITEMS = lang === 'en' ? ITEMS_EN : ITEMS_ES;

  if (reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="bg-[#16110D] border-y border-[#FF6B00]/35 py-2.5 px-4 overflow-x-auto no-scrollbar select-none"
      >
        <div className="flex items-center justify-start sm:justify-center gap-5 w-max sm:w-auto mx-auto">
          {ITEMS.slice(0, 5).map((label) => (
            <div key={label} className="inline-flex items-center gap-4 shrink-0">
              <span className="font-display font-bold uppercase tracking-[0.12em] text-sm text-[#FAF8F5]">
                {label}
              </span>
              <Flame className="w-3.5 h-3.5 text-[#FF6B00] shrink-0" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden bg-[#16110D] border-y border-[#FF6B00]/35 py-3 select-none"
    >
      <div className="animate-marquee items-center gap-8 will-change-transform">
        {repeated.map((label, idx) => (
          <div key={idx} className="inline-flex items-center gap-8 shrink-0">
            <span className="font-display font-bold uppercase tracking-[0.14em] text-sm sm:text-base text-[#FAF8F5]">
              {label}
            </span>
            <Flame className="w-4 h-4 text-[#FF6B00] shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
};
