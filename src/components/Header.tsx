import React, { useEffect, useRef, useState } from 'react';
import { ShoppingBag, ArrowUpRight } from 'lucide-react';
import { BRAND_INFO } from '../data/menu';
import { StockLogo } from './StockLogo';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { id: 'promos', label: 'Promos', href: '#promos' },
  { id: 'especialidades', label: 'Especialidades', href: '#especialidades' },
  { id: 'menu', label: 'Menú', href: '#menu' },
  { id: 'galeria', label: 'Galería', href: '#galeria' },
  { id: 'ubicacion', label: 'Ubicación', href: '#ubicacion' },
];

export const Header: React.FC<HeaderProps> = ({ cartCount, onOpenCart }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('promos');
  const mobilePillRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.05, 0.2, 0.45] }
    );

    NAV_LINKS.forEach((link) => {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const activePill = mobilePillRefs.current[activeId];
    if (activePill) {
      activePill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [activeId]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActiveId(id);
    const target = document.getElementById(id);
    if (target) {
      const offset = window.innerWidth < 1024 ? 112 : 76;
      const y = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#0D0D0D]/95 border-b border-[#FF6B00]/25'
          : 'bg-gradient-to-b from-[#0D0D0D]/95 via-[#0D0D0D]/80 to-[#0D0D0D]/40 lg:to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-2.5 pb-2 lg:py-3 flex items-center justify-between gap-2 sm:gap-4">
        <a href="#inicio" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
          <StockLogo className="w-9 h-9 sm:w-11 sm:h-11 shrink-0 transition-transform duration-200 group-hover:scale-105" />
          <div className="flex flex-col leading-none min-w-0">
            <span className="font-display font-extrabold text-lg sm:text-2xl tracking-wide uppercase text-[#FAF8F5] truncate">
              STOCK<span className="text-[#FF6B00]">.</span>
            </span>
            <span className="text-[11px] font-medium tracking-wider text-[#C8C0B4] truncate">
              Fast Food
              <span className="hidden sm:inline"> · {BRAND_INFO.websiteLabel}</span>
            </span>
          </div>
        </a>

        <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`text-sm font-medium transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[#FF6B00] after:transition-all ${
                  isActive
                    ? 'text-[#FAF8F5] after:w-full'
                    : 'text-[#C8C0B4] hover:text-[#FAF8F5] after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={BRAND_INFO.quoteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-lg border border-[#F5B700]/45 bg-[#19120C] hover:border-[#F5B700] hover:bg-[#231910] text-xs sm:text-sm font-semibold text-[#F5B700] transition-colors whitespace-nowrap"
          >
            <span>Cotizar</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Abrir pedido (${cartCount} artículos)`}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-lg bg-[#FF6B00] hover:bg-[#E05600] text-[#0D0D0D] font-bold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span className="hidden min-[380px]:inline">Pedido</span>
            <span className="tabular-nums inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded bg-[#0D0D0D] text-[#FAF8F5] text-xs font-bold">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Anchored Mobile Section Strip (no hamburger menu) */}
      <nav
        aria-label="Secciones"
        className="lg:hidden border-t border-[#FAF8F5]/10 bg-[#0D0D0D]/90 px-3 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar"
      >
        {NAV_LINKS.map((link) => {
          const isActive = activeId === link.id;
          return (
            <a
              key={link.id}
              ref={(el) => {
                mobilePillRefs.current[link.id] = el;
              }}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.id)}
              aria-current={isActive ? 'location' : undefined}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                isActive
                  ? 'bg-[#FF6B00] text-[#0D0D0D] font-bold shadow-[0_0_14px_rgba(255,107,0,0.4)]'
                  : 'bg-[#151515] text-[#C8C0B4] border border-[#FAF8F5]/12 hover:text-[#FAF8F5]'
              }`}
            >
              {link.label}
            </a>
          );
        })}
      </nav>
    </header>
  );
};
