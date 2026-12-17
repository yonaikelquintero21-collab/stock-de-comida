export type MenuCategory =
  | 'Hamburguesas'
  | 'Combos y Promos'
  | 'Broaster y Alitas'
  | 'Salchipapas y Hot Dogs'
  | 'Frappes y Bebidas';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  priceLabel: string;
  numericPrice: number | null;
  houseFavorite?: boolean;
  image?: string;
  imagePosition?: string;
  tag?: string;
  variants?: string[];
}

export interface GalleryPost {
  id: string;
  title: string;
  date: string;
  caption: string;
  image: string;
  imagePosition?: string;
  categoryLabel: string;
  linkedMenuItemId?: string;
}

export const BRAND_INFO = {
  title: 'STOCK.',
  subtitle: 'Fast Food · Burgers & Grill',
  websiteLabel: 'soy-stock.com',
  websiteUrl: 'https://www.soy-stock.com',
  quoteUrl: 'https://www.soy-stock.com/#cotizar',
  phoneDisplay: '+58 414-7445867',
  phoneRaw: '584147445867',
  whatsappDirectUrl:
    'https://wa.me/584147445867?text=Hola%20Stock%2C%20quiero%20cotizar%20una%20p%C3%A1gina%20web%20o%20flyer',
  slogan: 'Fast Food · Burgers & Grill',
  motto: 'Broaster, Burgers & Más',
  locationShort: 'Web Demo para Negocios · soy-stock.com',
  locationDetail:
    'Personalizamos esta página web con el nombre, logo, dirección exacta, carta y precios de tu restaurante o negocio de comida rápida.',
  deliveryInfo:
    'Delivery coordinado directo por WhatsApp con zonas, horarios y métodos de pago configurables para tu ciudad.',
  hoursPrimary: '5:00 PM – 11:40 PM',
  hoursSurprise: '7:00 AM – 12:30 PM',
  hoursNote:
    'Horario de muestra configurable: atención diaria de Fast Food, entregas programadas o pedidos especiales por encargo.',
};

export const MENU_ITEMS: MenuItem[] = [
  // Combos y Promos
  {
    id: 'promo-alitas-tacacho',
    name: 'Alitas Mixtas con Tacacho',
    category: 'Combos y Promos',
    description:
      'Nuestra especialidad de la casa: alitas crujientes y glaseadas acompañadas de tacacho y ensalada fresca.',
    priceLabel: 'Consultar',
    numericPrice: null,
    houseFavorite: true,
    image: '/images/luxbur-cover.jpg',
    tag: 'Especialidad',
  },
  {
    id: 'combo-pana',
    name: 'Combo Familiar Hot Dogs + Papas',
    category: 'Combos y Promos',
    description:
      'Hot dogs completos con queso rallado, papitas y salsas + ración de papas fritas y gaseosa.',
    priceLabel: 'Consultar',
    numericPrice: null,
    image: '/images/combo-pana-hd.jpg',
    tag: 'Para Compartir',
  },
  {
    id: 'combo-para-dos',
    name: 'Combo Para Dos',
    category: 'Combos y Promos',
    description:
      'Elige entre Hamburguesas, Broaster o Club Sándwich acompañados con papas fritas y bebidas frías.',
    priceLabel: 'Consultar',
    numericPrice: null,
    houseFavorite: true,
    image: '/images/combo-para-dos-hd.jpg',
    variants: ['Hamburguesas', 'Broaster', 'Club Sándwich'],
  },
  {
    id: 'cajita-sorpresa',
    name: 'Cajitas Sorpresas Personalizadas',
    category: 'Combos y Promos',
    description:
      'Para cumpleaños, aniversarios y fechas especiales: burgers, alitas, club sándwich o salchipapas con dedicatoria y detalles. Pedido con 1 día de anticipación.',
    priceLabel: 'Consultar',
    numericPrice: null,
    houseFavorite: true,
    image: '/images/burger-triple-hd.jpg',
    tag: 'A Pedido',
  },

  // Hamburguesas
  {
    id: 'burger-clasica',
    name: 'Hamburguesa Clásica Stock',
    category: 'Hamburguesas',
    description:
      'Carne jugosa a la plancha con queso fundido, lechuga, tomate, papitas al hilo y salsas de la casa.',
    priceLabel: 'Consultar',
    numericPrice: null,
    houseFavorite: true,
    image: '/images/burger-sencilla-hd.jpg',
    tag: 'Clásica',
  },
  {
    id: 'burger-royal',
    name: 'Hamburguesa Royal Stock',
    category: 'Hamburguesas',
    description:
      'Carne a la plancha con huevo frito, queso derretido, jamón, vegetales frescos y cremas.',
    priceLabel: 'Consultar',
    numericPrice: null,
    houseFavorite: true,
    image: '/images/burger-4-proteinas-hd.jpg',
    tag: 'Favorita',
  },
  {
    id: 'burger-doble-especial',
    name: 'Doble Burger Especial',
    category: 'Hamburguesas',
    description:
      'Doble carne a la plancha con queso cheddar fundido, tocino crocante, vegetales y salsa de la casa.',
    priceLabel: 'Consultar',
    numericPrice: null,
    houseFavorite: true,
    image: '/images/hero-bg.jpg',
    tag: 'Doble',
  },
  {
    id: 'burger-crispy',
    name: 'Burger Crispy de Pollo',
    category: 'Hamburguesas',
    description:
      'Filete de pollo crujiente dorado al momento con queso cheddar, tocino, lechuga, tomate y salsas.',
    priceLabel: 'Consultar',
    numericPrice: null,
    houseFavorite: true,
    image: '/images/burger-crispy-hd.jpg',
  },
  {
    id: 'burger-triple',
    name: 'Triple Stock Burger',
    category: 'Hamburguesas',
    description:
      'Triple carne con triple queso, tocino y papas fritas para los de buen apetito.',
    priceLabel: 'Consultar',
    numericPrice: null,
    image: '/images/burger-triple-hd.jpg',
  },
  {
    id: 'club-sandwich',
    name: 'Club Sándwich & Sándwiches',
    category: 'Hamburguesas',
    description:
      'Sándwich tostado cargado con pollo, jamón, queso, huevo y papas doradas.',
    priceLabel: 'Consultar',
    numericPrice: null,
    image: '/images/pepito-hd.jpg',
  },

  // Broaster y Alitas
  {
    id: 'pollo-broaster',
    name: 'Pollo Broaster Crujiente',
    category: 'Broaster y Alitas',
    description:
      'Presas doradas y jugosas por dentro acompañadas de papas fritas, ensalada y cremas.',
    priceLabel: 'Consultar',
    numericPrice: null,
    houseFavorite: true,
    image: '/images/burger-crispy-hd.jpg',
    tag: 'Top Ventas',
  },
  {
    id: 'alitas-salsas',
    name: 'Alitas Crispy / BBQ / Acevichadas',
    category: 'Broaster y Alitas',
    description:
      'Alitas crocantes bañadas en tu salsa favorita, listas para compartir o pedir con papas.',
    priceLabel: 'Consultar',
    numericPrice: null,
    houseFavorite: true,
    image: '/images/luxbur-cover.jpg',
    variants: ['Crispy', 'BBQ', 'Acevichadas'],
  },

  // Salchipapas y Hot Dogs
  {
    id: 'salchipapas-stock',
    name: 'Salchipapas Stock',
    category: 'Salchipapas y Hot Dogs',
    description:
      'Papas fritas doradas con hot dog en rodajas, baño de queso cheddar fundido y cremas de la casa.',
    priceLabel: 'Consultar',
    numericPrice: null,
    houseFavorite: true,
    image: '/images/perros-especiales-hd.jpg',
    tag: 'Clásico',
  },
  {
    id: 'hot-dogs-especiales',
    name: 'Hot Dogs Especiales',
    category: 'Salchipapas y Hot Dogs',
    description:
      'Pan suave con salchicha a la plancha, queso rallado, tocino, papitas al hilo y salsas.',
    priceLabel: 'Consultar',
    numericPrice: null,
    image: '/images/perros-especiales-hd.jpg',
  },

  // Frappes y Bebidas
  {
    id: 'frappes-stock',
    name: 'Frappes & Bebidas Frías',
    category: 'Frappes y Bebidas',
    description:
      'Frappes cremosos preparados al momento, gaseosas heladas y acompañantes para tu pedido.',
    priceLabel: 'Consultar',
    numericPrice: null,
    image: '/images/promo-shawarma-hd.jpg',
    variants: ['Frappe Oreo', 'Frappe Café', 'Frappe Fresa', 'Gaseosa'],
  },
];

export const FEATURED_NINE_ITEMS = [
  { name: 'Hamburguesa Clásica', note: 'Carne, queso y salsas', menuItemId: 'burger-clasica' },
  { name: 'Hamburguesa Royal', note: 'Con huevo y queso', menuItemId: 'burger-royal' },
  { name: 'Doble Especial', note: 'Doble carne + tocino', menuItemId: 'burger-doble-especial' },
  { name: 'Pollo Broaster', note: 'Crujiente con papas', menuItemId: 'pollo-broaster' },
  { name: 'Salchipapas', note: 'Con cheddar fundido', menuItemId: 'salchipapas-stock' },
  { name: 'Alitas Mixtas', note: 'BBQ, Crispy o Acevichada', menuItemId: 'alitas-salsas' },
  { name: 'Alitas + Tacacho', note: 'Especial de la casa', menuItemId: 'promo-alitas-tacacho' },
  { name: 'Club Sándwich', note: 'Ideal para compartir', menuItemId: 'club-sandwich' },
  { name: 'Cajita Sorpresa', note: 'Con 1 día de anticipación', menuItemId: 'cajita-sorpresa' },
];

export const GALLERY_POSTS: GalleryPost[] = [
  {
    id: 'gal-alitas-tacacho',
    title: 'Alitas Mixtas con Tacacho',
    date: 'Especial de la Casa',
    caption: 'Nuestras alitas mixtas servidas con tacacho dorado y ensalada fresca recién preparada.',
    image: '/images/luxbur-cover.jpg',
    categoryLabel: 'Especialidad',
    linkedMenuItemId: 'promo-alitas-tacacho',
  },
  {
    id: 'gal-triple',
    title: 'Triple Burger & Papas',
    date: 'Fast Food',
    caption: 'Triple carne a la plancha con queso fundido, tocino y papas fritas crujientes.',
    image: '/images/burger-triple-hd.jpg',
    categoryLabel: 'Hamburguesas',
    linkedMenuItemId: 'burger-triple',
  },
  {
    id: 'gal-club',
    title: 'Club Sándwich Cargado',
    date: 'Coffe & Snack',
    caption: 'Ideal para meriendas, cajas sorpresas o cenas rápidas con full relleno.',
    image: '/images/pepito-hd.jpg',
    categoryLabel: 'Sándwiches',
    linkedMenuItemId: 'club-sandwich',
  },
  {
    id: 'gal-combo-dos',
    title: 'Combo Para Dos',
    date: 'Para Compartir',
    caption: 'Dos hamburguesas cargadas con papas fritas y bebidas bien frías.',
    image: '/images/combo-para-dos-hd.jpg',
    categoryLabel: 'Combos',
    linkedMenuItemId: 'combo-para-dos',
  },
  {
    id: 'gal-hotdogs',
    title: 'Hot Dogs Especiales',
    date: 'Fast Food',
    caption: 'Cargados con queso rallado, tocino crocante, papitas y salsas de la casa.',
    image: '/images/perros-especiales-hd.jpg',
    categoryLabel: 'Hot Dogs',
    linkedMenuItemId: 'hot-dogs-especiales',
  },
  {
    id: 'gal-royal',
    title: 'Hamburguesa Royal',
    date: 'Favorita',
    caption: 'Preparada al momento con queso cheddar, tocino y salsas cremosas.',
    image: '/images/burger-4-proteinas-hd.jpg',
    categoryLabel: 'Recomendada',
    linkedMenuItemId: 'burger-royal',
  },
  {
    id: 'gal-crispy',
    title: 'Pollo Crispy & Broaster',
    date: 'Crocante',
    caption: 'Pollo dorado y crujiente con queso derretido, tocino y vegetales frescos.',
    image: '/images/burger-crispy-hd.jpg',
    categoryLabel: 'Broaster & Crispy',
    linkedMenuItemId: 'pollo-broaster',
  },
  {
    id: 'gal-clasica',
    title: 'Clásica Burger',
    date: 'Todos los días',
    caption: 'Pan con ajonjolí, carne jugosa, queso fundido, vegetales frescos y salsas.',
    image: '/images/burger-sencilla-hd.jpg',
    categoryLabel: 'Clásica',
    linkedMenuItemId: 'burger-clasica',
  },
];
