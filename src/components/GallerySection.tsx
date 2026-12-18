import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Plus, Maximize2 } from 'lucide-react';
import { BRAND_INFO, GALLERY_POSTS, MENU_ITEMS, type GalleryPost, type MenuItem } from '../data/menu';
import { useDeviceTier } from '../lib/useDeviceTier';
import { GALLERY_POST_EN, useI18n } from '../lib/i18n';

interface GallerySectionProps {
  onAddToCart: (item: MenuItem) => void;
  onOpenPost: (post: GalleryPost) => void;
}

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const GallerySection: React.FC<GallerySectionProps> = ({ onAddToCart, onOpenPost }) => {
  const { tier, reducedMotion } = useDeviceTier();
  const { lang } = useI18n();
  const isEn = lang === 'en';
  const isLow = tier === 'low' || reducedMotion;

  return (
    <section
      id="galeria"
      className="scroll-mt-28 lg:scroll-mt-20 py-10 sm:py-20 px-4 sm:px-8 max-w-7xl mx-auto border-t border-[#FAF8F5]/12"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
        <div>
          <h2 className="font-display font-extrabold uppercase text-4xl sm:text-5xl text-[#FAF8F5] tracking-tight">
            {isEn ? (
              <>
                Dishes &amp; <span className="text-[#FF6B00]">Specialties</span>
              </>
            ) : (
              <>
                Platos y <span className="text-[#FF6B00]">Especialidades</span>
              </>
            )}
          </h2>
          <p className="mt-2 text-[#C8C0B4] max-w-2xl text-sm sm:text-base">
            {isEn
              ? `Mixed wings with tacacho, loaded burgers, broaster, hot dogs and combos available at ${BRAND_INFO.title}.`
              : `Alitas mixtas con tacacho, hamburguesas cargadas, broaster, hot dogs y combos disponibles en ${BRAND_INFO.title}.`}
          </p>
        </div>

        <a
          href={BRAND_INFO.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#FAF8F5]/20 bg-[#151515] hover:border-[#FF6B00] text-sm font-semibold text-[#FAF8F5] transition-colors"
        >
          <Globe className="w-4 h-4 text-[#FF6B00]" />
          <span>{isEn ? 'Visit STOCK. Portfolio' : 'Ver Portafolio STOCK.'}</span>
        </a>
      </div>

      {/* Editorial Asymmetric Photo Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {GALLERY_POSTS.map((post, idx) => {
          const linkedItem = post.linkedMenuItemId
            ? MENU_ITEMS.find((m) => m.id === post.linkedMenuItemId)
            : undefined;
          const isFeatured = idx === 0 || idx === 5;
          const enPost = isEn ? GALLERY_POST_EN[post.id] : undefined;
          const title = enPost?.title ?? post.title;
          const caption = enPost?.caption ?? post.caption;
          const categoryLabel = enPost?.categoryLabel ?? post.categoryLabel;

          return (
            <motion.article
              key={post.id}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: isLow ? 0.28 : 0.45,
                delay: isLow ? 0 : Math.min(idx * 0.04, 0.2),
                ease: EASE_OUT,
              }}
              className={`group relative rounded-2xl overflow-hidden bg-[#151515] border border-[#FAF8F5]/12 hover:border-[#FF6B00]/45 transition-colors flex flex-col ${
                isFeatured ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => onOpenPost(post)}
                className={`relative w-full overflow-hidden text-left cursor-zoom-in ${
                  isFeatured ? 'h-60 sm:h-72' : 'h-60 sm:h-64'
                }`}
              >
                <img
                  src={post.image}
                  alt={title}
                  loading="lazy"
                  decoding="async"
                  className={`w-full h-full object-cover ${
                    post.imagePosition ?? 'object-center'
                  } group-hover:scale-105 transition-transform duration-500`}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(13,13,13,0.08) 0%, rgba(13,13,13,0.25) 55%, rgba(13,13,13,0.92) 100%)',
                  }}
                />
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded bg-[#0D0D0D]/85 text-[#F5B700] text-xs font-semibold">
                    {categoryLabel}
                  </span>
                  <span className="p-1.5 rounded bg-[#0D0D0D]/75 text-[#FAF8F5] opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>

                <div className="absolute bottom-3 left-4 right-4">
                  <h3 className="font-display font-bold uppercase text-xl sm:text-2xl text-[#FAF8F5] leading-tight">
                    {title}
                  </h3>
                  <p className="text-xs text-[#C8C0B4] mt-1 line-clamp-2">{caption}</p>
                </div>
              </button>

              {linkedItem && (
                <div className="px-4 py-3 flex items-center justify-between gap-3 bg-[#151515] border-t border-[#FAF8F5]/10">
                  <span className="text-xs text-[#C8C0B4] font-medium">
                    {isEn && linkedItem.priceLabel === 'Consultar'
                      ? 'Ask Price'
                      : linkedItem.priceLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAddToCart(linkedItem)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#1E1A17] hover:bg-[#FF6B00] active:scale-95 text-[#FAF8F5] hover:text-[#0D0D0D] border border-[#FF6B00]/40 text-xs font-bold transition-all cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{isEn ? 'Order' : 'Pedir'}</span>
                  </button>
                </div>
              )}
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};
