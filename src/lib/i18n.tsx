import React, { createContext, useContext, useEffect, useState } from 'react';
import type { MenuCategory } from '../data/menu';

export type Lang = 'es' | 'en';

interface I18nContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
}

const I18nContext = createContext<I18nContextValue>({
  lang: 'es',
  setLang: () => {},
  toggleLang: () => {},
});

function detectInitialLang(): Lang {
  if (typeof window === 'undefined') return 'es';
  try {
    const saved = window.localStorage.getItem('stock_lang');
    if (saved === 'en' || saved === 'es') return saved;
  } catch {
    // Ignore storage errors
  }
  const navLang = (navigator.language || '').toLowerCase();
  return navLang.startsWith('en') ? 'en' : 'es';
}

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(detectInitialLang);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem('stock_lang', next);
    } catch {
      // Ignore
    }
  };

  const toggleLang = () => setLang(lang === 'es' ? 'en' : 'es');

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <I18nContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </I18nContext.Provider>
  );
};

export function useI18n() {
  return useContext(I18nContext);
}

export const CATEGORY_LABELS: Record<MenuCategory, { es: string; en: string }> = {
  Hamburguesas: { es: 'Hamburguesas', en: 'Burgers' },
  'Broaster y Alitas': { es: 'Broaster y Alitas', en: 'Broaster & Wings' },
  'Salchipapas y Hot Dogs': { es: 'Salchipapas y Hot Dogs', en: 'Loaded Fries & Hot Dogs' },
  'Combos y Promos': { es: 'Combos y Promos', en: 'Combos & Promos' },
  'Frappes y Bebidas': { es: 'Frappes y Bebidas', en: 'Frappes & Drinks' },
};

export const MENU_ITEM_EN: Record<
  string,
  {
    name: string;
    description: string;
    tag?: string;
    variants?: Record<string, string>;
  }
> = {
  'promo-alitas-tacacho': {
    name: 'Mixed Wings with Tacacho',
    description:
      'Our house specialty: crispy glazed chicken wings served with golden tacacho and fresh salad.',
    tag: 'Specialty',
  },
  'combo-pana': {
    name: 'Family Hot Dogs + Fries Combo',
    description:
      'Loaded hot dogs with grated cheese, shoestring fries & sauces + a side of french fries and soda.',
    tag: 'To Share',
  },
  'combo-para-dos': {
    name: 'Combo for Two',
    description:
      'Choose between Burgers, Crispy Broaster, or Club Sandwich served with french fries and cold drinks.',
    variants: {
      Hamburguesas: 'Burgers',
      Broaster: 'Broaster',
      'Club Sándwich': 'Club Sandwich',
    },
  },
  'cajita-sorpresa': {
    name: 'Custom Surprise Gift Boxes',
    description:
      'For birthdays, anniversaries & special dates: burgers, wings, club sandwich or loaded fries with a custom note. Order 1 day ahead.',
    tag: 'Pre-Order',
  },
  'burger-clasica': {
    name: 'Classic Stock Burger',
    description:
      'Juicy grilled beef patty with melted cheese, lettuce, tomato, shoestring fries and house sauces.',
    tag: 'Classic',
  },
  'burger-royal': {
    name: 'Royal Stock Burger',
    description:
      'Grilled beef patty topped with a fried egg, melted cheese, ham, fresh veggies and creamy sauces.',
    tag: 'Favorite',
  },
  'burger-doble-especial': {
    name: 'Double Special Burger',
    description:
      'Double grilled beef patties with melted cheddar cheese, crispy bacon, fresh veggies and house sauce.',
    tag: 'Double',
  },
  'burger-crispy': {
    name: 'Crispy Chicken Burger',
    description:
      'Freshly fried crispy chicken fillet with cheddar cheese, bacon, lettuce, tomato and sauces.',
  },
  'burger-triple': {
    name: 'Triple Stock Burger',
    description:
      'Triple beef patty with triple cheese, crispy bacon and french fries for big appetites.',
  },
  'club-sandwich': {
    name: 'Club Sandwich & Melts',
    description:
      'Toasted triple-decker sandwich loaded with chicken, ham, cheese, egg and golden fries.',
  },
  'pollo-broaster': {
    name: 'Crispy Broaster Chicken',
    description:
      'Golden crispy outside and juicy inside chicken pieces served with french fries, salad and sauces.',
    tag: 'Best Seller',
  },
  'alitas-salsas': {
    name: 'Wings: Crispy / BBQ / Acevichadas',
    description:
      'Crunchy chicken wings tossed in your favorite glaze, ready to share or pair with fries.',
    variants: {
      Crispy: 'Crispy',
      BBQ: 'BBQ',
      Acevichadas: 'Acevichada',
    },
  },
  'salchipapas-stock': {
    name: 'Stock Loaded Fries',
    description:
      'Golden french fries topped with sliced grilled sausage, melted cheddar cheese sauce and house creams.',
    tag: 'Classic',
  },
  'hot-dogs-especiales': {
    name: 'Loaded Special Hot Dogs',
    description:
      'Soft bun with grilled sausage, grated cheese, bacon, shoestring potatoes and house sauces.',
  },
  'frappes-stock': {
    name: 'Frappes & Cold Drinks',
    description:
      'Creamy made-to-order frappes, ice-cold sodas and refreshing sides for your meal.',
    variants: {
      'Frappe Oreo': 'Oreo Frappe',
      'Frappe Café': 'Coffee Frappe',
      'Frappe Fresa': 'Strawberry Frappe',
      Gaseosa: 'Soda',
    },
  },
};

export const FEATURED_NINE_EN: Record<string, { name: string; note: string }> = {
  'burger-clasica': { name: 'Classic Burger', note: 'Beef, cheese & sauces' },
  'burger-royal': { name: 'Royal Burger', note: 'With fried egg & cheese' },
  'burger-doble-especial': { name: 'Double Special', note: 'Double beef + bacon' },
  'pollo-broaster': { name: 'Broaster Chicken', note: 'Crispy with fries' },
  'salchipapas-stock': { name: 'Loaded Fries', note: 'With melted cheddar' },
  'alitas-salsas': { name: 'Mixed Wings', note: 'BBQ, Crispy or Glazed' },
  'promo-alitas-tacacho': { name: 'Wings + Tacacho', note: 'House specialty' },
  'club-sandwich': { name: 'Club Sandwich', note: 'Great for sharing' },
  'cajita-sorpresa': { name: 'Surprise Box', note: 'Order 1 day ahead' },
};

export const GALLERY_POST_EN: Record<
  string,
  { title: string; date: string; caption: string; categoryLabel: string }
> = {
  'gal-alitas-tacacho': {
    title: 'Mixed Wings with Tacacho',
    date: 'House Specialty',
    caption: 'Crispy mixed wings served with golden tacacho and fresh house salad.',
    categoryLabel: 'Specialty',
  },
  'gal-triple': {
    title: 'Triple Burger & Fries',
    date: 'Fast Food',
    caption: 'Triple grilled beef with melted cheese, crispy bacon and golden fries.',
    categoryLabel: 'Burgers',
  },
  'gal-club': {
    title: 'Loaded Club Sandwich',
    date: 'Coffee & Snack',
    caption: 'Ideal for snacks, surprise gift boxes or quick hearty dinners.',
    categoryLabel: 'Sandwiches',
  },
  'gal-combo-dos': {
    title: 'Combo for Two',
    date: 'To Share',
    caption: 'Two loaded burgers served with crispy fries and ice-cold drinks.',
    categoryLabel: 'Combos',
  },
  'gal-hotdogs': {
    title: 'Special Hot Dogs',
    date: 'Fast Food',
    caption: 'Loaded with grated cheese, crispy bacon, shoestring fries and house sauces.',
    categoryLabel: 'Hot Dogs',
  },
  'gal-royal': {
    title: 'Royal Burger',
    date: 'Favorite',
    caption: 'Freshly grilled with cheddar cheese, bacon and creamy house sauces.',
    categoryLabel: 'Recommended',
  },
  'gal-crispy': {
    title: 'Crispy Chicken & Broaster',
    date: 'Crunchy',
    caption: 'Golden crispy chicken with melted cheese, bacon and fresh veggies.',
    categoryLabel: 'Broaster & Crispy',
  },
  'gal-clasica': {
    title: 'Classic Burger',
    date: 'Every day',
    caption: 'Sesame bun, juicy beef patty, melted cheese, fresh veggies and sauces.',
    categoryLabel: 'Classic',
  },
};
