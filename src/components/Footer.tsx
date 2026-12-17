import React from 'react';
import { Facebook, MessageCircle, Mail } from 'lucide-react';
import { BRAND_INFO } from '../data/menu';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#FAF8F5]/12 bg-[#0A0A0A] py-10 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <img
            src="/images/luxbur-emblem.jpg"
            alt="Logo Lux Bur"
            className="w-10 h-10 rounded-full object-cover border border-[#F5B700]/65 bg-black"
          />
          <div>
            <p className="font-display font-extrabold uppercase text-xl text-[#FAF8F5]">
              LUX <span className="text-[#FF6B00]">BUR</span>
            </p>
            <p className="text-xs text-[#C8C0B4]">
              {BRAND_INFO.locationShort} · Pucallpa, Perú
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-[#C8C0B4]">
          <a
            href={BRAND_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#FAF8F5] transition-colors"
          >
            <Facebook className="w-4 h-4 text-[#FF6B00]" />
            <span>{BRAND_INFO.facebookHandle}</span>
          </a>

          <a
            href={`mailto:${BRAND_INFO.email}`}
            className="inline-flex items-center gap-1.5 hover:text-[#FAF8F5] transition-colors"
          >
            <Mail className="w-4 h-4 text-[#F5B700]" />
            <span>{BRAND_INFO.email}</span>
          </a>

          <a
            href={BRAND_INFO.whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-md border border-[#FF6B00]/50 bg-[#19120C] hover:border-[#F5B700] text-[#FAF8F5] font-semibold transition-colors"
          >
            <span className="w-5 h-5 rounded bg-gradient-to-br from-[#FF6B00] to-[#F5B700] text-[#0D0D0D] inline-flex items-center justify-center shrink-0">
              <MessageCircle className="w-3 h-3" />
            </span>
            <span>{BRAND_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
