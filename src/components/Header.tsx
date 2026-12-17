import React, { useEffect, useState } from 'react';
import { ShoppingBag, MessageCircle, Menu, X } from 'lucide-react';
import { BRAND_INFO } from '../data/menu';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: 'Promos', href: '#promos' },
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'Menú', href: '#menu' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Ubicación', href: '#ubicacion' },
];

export const Header: React.FC<HeaderProps> = ({ cartCount, onOpenCart }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMobileNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.replace('#', '');
    setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        const y = target.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#0D0D0D]/95 border-b border-[#FF6B00]/25 py-2.5'
          : 'bg-gradient-to-b from-[#0D0D0D]/95 via-[#0D0D0D]/70 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between gap-2 sm:gap-4">
        <a href="#inicio" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
          <img
            src="/images/luxbur-emblem.jpg"
            alt="Logo Lux Bur"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover border border-[#F5B700]/75 shrink-0 bg-black"
          />
          <div className="flex flex-col leading-none min-w-0">
            <span className="font-display font-extrabold text-lg sm:text-2xl tracking-wide uppercase text-[#FAF8F5] truncate">
              LUX <span className="text-[#FF6B00]">BUR</span>
            </span>
            <span className="text-[11px] font-medium tracking-wider text-[#C8C0B4] truncate">
              Coffe &amp; Snack
              <span className="hidden sm:inline"> · Pucallpa</span>
            </span>
          </div>
        </a>

        <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#C8C0B4] hover:text-[#FAF8F5] transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 hover:after:w-full after:bg-[#FF6B00] after:transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={BRAND_INFO.whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 pl-1.5 pr-3.5 py-1.5 rounded-lg border border-[#FF6B00]/55 bg-[#19120C] hover:border-[#F5B700] hover:bg-[#231910] hover:shadow-[0_0_20px_rgba(255,107,0,0.22)] text-xs font-semibold text-[#FAF8F5] transition-all whitespace-nowrap"
          >
            <span className="w-6 h-6 rounded-md bg-gradient-to-br from-[#FF6B00] to-[#F5B700] text-[#0D0D0D] inline-flex items-center justify-center shrink-0">
              <MessageCircle className="w-3.5 h-3.5" />
            </span>
            <span>WhatsApp</span>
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

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="lg:hidden p-2 rounded-lg border border-[#FAF8F5]/15 bg-[#151515] text-[#FAF8F5] cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#151515] border-t border-[#FAF8F5]/12 px-4 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleMobileNav(e, link.href)}
              className="block py-2.5 px-3 rounded-lg text-base font-medium text-[#FAF8F5] hover:bg-[#1E1A17]"
            >
              {link.label}
            </a>
          ))}
          <a
            href={BRAND_INFO.whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 py-2.5 px-3 rounded-lg border border-[#FF6B00]/55 bg-[#19120C] text-[#FAF8F5] font-semibold text-sm"
          >
            <span className="w-6 h-6 rounded-md bg-gradient-to-br from-[#FF6B00] to-[#F5B700] text-[#0D0D0D] inline-flex items-center justify-center shrink-0">
              <MessageCircle className="w-3.5 h-3.5" />
            </span>
            <span>Abrir WhatsApp de Pedidos</span>
          </a>
        </div>
      )}
    </header>
  );
};
