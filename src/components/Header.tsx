import React, { useEffect, useRef, useState } from 'react';
import { ShoppingBag, Globe } from 'lucide-react';
import { BRAND_INFO } from '../data/menu';
import { StockLogo } from './StockLogo';
import { useI18n } from '../lib/i18n';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { id: 'promos', es: 'Promos', en: 'Promos', href: '#promos' },
  { id: 'especialidades', es: 'Especialidades', en: 'Specials', href: '#especialidades' },
  { id: 'menu', es: 'Menú', en: 'Menu', href: '#menu' },
  { id: 'galeria', es: 'Galería', en: 'Gallery', href: '#galeria' },
  { id: 'ubicacion', es: 'Ubicación', en: 'Location', href: '#ubicacion' },
];

export const Header: React.FC<HeaderProps> = ({ cartCount, onOpenCart }) => {
  const { lang, setLang } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [showMobileBar, setShowMobileBar] = useState(false);
  const [activeId, setActiveId] = useState<string>('promos');
  const mobilePillRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setShowMobileBar(y > 160);
    };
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
    if (!showMobileBar) return;
    const activePill = mobilePillRefs.current[activeId];
    if (activePill) {
      activePill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [activeId, showMobileBar]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActiveId(id);
    const target = document.getElementById(id);
    if (target) {
      const offset = window.innerWidth < 1024 ? 108 : 76;
      const y = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#0D0D0D]/95 border-b border-[#FF6B00]/25'
          : 'bg-gradient-to-b from-[#0D0D0D]/95 via-[#0D0D0D]/70 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-2 sm:gap-4">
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

        <nav aria-label={lang === 'en' ? 'Main navigation' : 'Navegación principal'} className="hidden lg:flex items-center gap-7">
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
                {link[lang]}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {/* ES / EN Language Toggle (visible on both mobile & desktop) */}
          <div
            role="group"
            aria-label={lang === 'en' ? 'Language selector' : 'Selector de idioma'}
            className="inline-flex items-center rounded-lg border border-[#FAF8F5]/18 bg-[#151515] p-0.5 shrink-0"
          >
            <Globe className="w-3.5 h-3.5 text-[#F5B700] ml-1.5 mr-1 hidden min-[380px]:inline shrink-0" />
            {(['es', 'en'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                className={`px-2 py-1 rounded-md text-[11px] sm:text-xs font-bold uppercase transition-colors cursor-pointer ${
                  lang === code
                    ? 'bg-[#F5B700] text-[#0D0D0D]'
                    : 'text-[#C8C0B4] hover:text-[#FAF8F5]'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={
              lang === 'en'
                ? `Open order (${cartCount} items)`
                : `Abrir pedido (${cartCount} artículos)`
            }
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-lg bg-[#FF6B00] hover:bg-[#E05600] text-[#0D0D0D] font-bold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span>{lang === 'en' ? 'Order' : 'Pedido'}</span>
            <span className="tabular-nums inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded bg-[#0D0D0D] text-[#FAF8F5] text-xs font-bold">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Anchored Mobile Section Strip: only appears when scrolling down */}
      {showMobileBar && (
        <nav
          aria-label={lang === 'en' ? 'Sections' : 'Secciones'}
          className="lg:hidden border-t border-[#FAF8F5]/10 bg-[#0D0D0D]/95 px-3 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar"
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
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'bg-[#FF6B00] text-[#0D0D0D] font-bold shadow-[0_0_12px_rgba(255,107,0,0.4)]'
                    : 'bg-[#151515] text-[#C8C0B4] border border-[#FAF8F5]/12 hover:text-[#FAF8F5]'
                }`}
              >
                {link[lang]}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
};
