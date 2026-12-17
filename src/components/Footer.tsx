import React from 'react';
import { Globe, Phone, ArrowUpRight } from 'lucide-react';
import { BRAND_INFO } from '../data/menu';
import { StockLogo } from './StockLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#FAF8F5]/12 bg-[#0A0A0A] pt-10 pb-24 sm:pb-10 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <StockLogo className="w-10 h-10 shrink-0" />
          <div>
            <p className="font-display font-extrabold uppercase text-xl text-[#FAF8F5]">
              STOCK<span className="text-[#FF6B00]">.</span>
            </p>
            <p className="text-xs text-[#C8C0B4]">
              Páginas Web &amp; Flyers · {BRAND_INFO.websiteLabel}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-[#C8C0B4]">
          <a
            href={BRAND_INFO.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#FAF8F5] transition-colors"
          >
            <Globe className="w-4 h-4 text-[#FF6B00]" />
            <span>{BRAND_INFO.websiteLabel}</span>
          </a>

          <a
            href={BRAND_INFO.quoteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#F5B700] hover:underline font-semibold"
          >
            <span>Cotizar</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <a
            href={`tel:+${BRAND_INFO.phoneRaw}`}
            className="inline-flex items-center gap-1.5 text-[#FAF8F5] hover:text-[#F5B700] font-semibold transition-colors tabular-nums"
          >
            <Phone className="w-3.5 h-3.5 text-[#FF6B00]" />
            <span>{BRAND_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
