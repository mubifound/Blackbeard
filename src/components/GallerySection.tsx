import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, Instagram, Scissors, X } from 'lucide-react';
import {
  BUSINESS_INFO,
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
} from '../data/barbershop';

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredItems: GalleryItem[] =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filteredItems.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#101010] border-b border-white/[0.08]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A36B] mb-3">
              Editorial Grooming Lookbook
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white uppercase leading-tight">
              CRAFTED WITH PRECISION.
            </h2>
          </motion.div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] border border-white/20 bg-[#242424] text-xs font-bold uppercase tracking-[0.14em] text-white hover:border-[#C6A36B] hover:text-[#C6A36B] transition-colors whitespace-nowrap"
            >
              <Instagram className="w-4 h-4 text-[#C6A36B]" />
              <span>Real Client Work on {BUSINESS_INFO.instagramHandle}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] border transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#C6A36B] text-[#101010] border-[#C6A36B]'
                    : 'bg-[#242424] text-white/75 border-white/[0.1] hover:border-white/30 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Asymmetrical Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 auto-rows-[250px] sm:auto-rows-[280px]">
          {filteredItems.map((item, idx) => {
            const hasFailed = Boolean(failedImages[item.id]);
            const gridSpan = activeCategory === 'All' ? item.spanClass : 'md:col-span-1 md:row-span-1';
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.05, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group relative overflow-hidden border border-white/[0.1] bg-[#242424] text-left focus-visible:outline-2 focus-visible:outline-[#C6A36B] ${gridSpan}`}
              >
                {!hasFailed ? (
                  <img
                    src={item.image}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    onError={() => setFailedImages((prev) => ({ ...prev, [item.id]: true }))}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#242424]">
                    <Scissors className="w-8 h-8 text-[#C6A36B] mb-2" />
                    <p className="font-serif text-lg text-white">{item.title}</p>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#101010]/90 via-[#101010]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity"
                />

                <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C6A36B]">
                      {item.category}
                    </p>
                    <h3 className="font-serif text-lg sm:text-xl font-semibold text-white mt-0.5">
                      {item.title}
                    </h3>
                    <p className="text-xs text-white/65 mt-1 line-clamp-1">{item.caption}</p>
                  </div>
                  <span className="w-9 h-9 border border-white/20 bg-[#101010]/70 flex items-center justify-center text-white group-hover:border-[#C6A36B] group-hover:text-[#C6A36B] transition-colors shrink-0">
                    <Expand className="w-4 h-4" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-white/60 leading-relaxed">
          Note: The studio compositions above illustrate Blackbeard&apos;s grooming aesthetics and
          atmosphere. Browse authentic client haircuts and beard transformations directly on{' '}
          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C6A36B] underline hover:text-[#D5B582]"
          >
            Instagram ({BUSINESS_INFO.instagramHandle})
          </a>{' '}
          and{' '}
          <a
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C6A36B] underline hover:text-[#D5B582]"
          >
            Google Maps
          </a>
          .
        </p>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-[#101010]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.97, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.97, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#242424] border border-white/15 overflow-hidden"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C6A36B]">
                    {activeItem.category}
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl text-white">{activeItem.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="w-10 h-10 border border-white/15 bg-[#101010] text-white hover:border-[#C6A36B] hover:text-[#C6A36B] flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative bg-[#101010] max-h-[68vh] flex items-center justify-center overflow-hidden">
                <img
                  src={activeItem.image}
                  alt={activeItem.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[68vh] w-full object-contain"
                />
              </div>

              <div className="px-5 py-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-white/70">{activeItem.caption}</p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    aria-label="Previous visual"
                    className="w-10 h-10 border border-white/15 bg-[#101010] text-white hover:border-[#C6A36B] flex items-center justify-center"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredItems.length)}
                    aria-label="Next visual"
                    className="w-10 h-10 border border-white/15 bg-[#101010] text-white hover:border-[#C6A36B] flex items-center justify-center"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
