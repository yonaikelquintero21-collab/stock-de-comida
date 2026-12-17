import React from 'react';
import { Flame } from 'lucide-react';
import { useDeviceTier } from '../lib/useDeviceTier';

const ITEMS = [
  'LUX BUR · COFFE & SNACK',
  'AV. SALVADOR ALLENDE 203 · FRENTE A LA SUNAT',
  'BROASTER · HAMBURGUESAS · SALCHIPAPAS',
  'ALITAS MIXTAS CON TACACHO',
  'CAJITAS SORPRESAS POR PEDIDO',
  'DELIVERY PUCALLPA · YARINACOCHA · MANANTAY',
  'FAST FOOD TODOS LOS DÍAS 5 PM – 11:40 PM',
];

export const MarqueeStrip: React.FC = () => {
  const { reducedMotion } = useDeviceTier();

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
