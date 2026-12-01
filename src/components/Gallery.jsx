import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { SectionDivider } from './Ornaments';

const ASPECT_CLASS = {
  portrait: 'aspect-[3/4]',
  tall: 'aspect-[4/5]',
  landscape: 'aspect-[4/3]',
  square: 'aspect-square',
};

export default function Gallery() {
  const prefersReducedMotion = useReducedMotion();
  const { galleryImages } = weddingConfig;
  const [activeIndex, setActiveIndex] = useState(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + galleryImages.length) % galleryImages.length
    );
  }, [galleryImages.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % galleryImages.length));
  }, [galleryImages.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = activeIndex !== null ? galleryImages[activeIndex] : null;

  return (
    <section id="gallery" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-sage">
            Captured Moments
          </p>
          <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-medium text-espresso">
            Photo Gallery
          </h2>
          <SectionDivider className="mt-4" />
          <p className="mt-4 text-sm sm:text-base text-taupe">
            A glimpse into our cherished memories together. Tap any portrait to view in full.
          </p>
        </div>

        {/* Responsive Masonry Grid: 2 columns on mobile, 3 on tablet/desktop */}
        <div className="mt-12 columns-2 md:columns-3 gap-3 sm:gap-5 space-y-3 sm:space-y-5">
          {galleryImages.map((photo, index) => {
            const aspectClass = ASPECT_CLASS[photo.aspect] || 'aspect-[3/4]';

            return (
              <motion.figure
                key={photo.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: (index % 3) * 0.07 }}
                className="break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`View photo: ${photo.caption || photo.alt}`}
                  className={`group relative block w-full overflow-hidden rounded-2xl border border-gold/25 bg-champagne/30 shadow-[0_12px_30px_-14px_rgba(58,46,40,0.16)] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer ${aspectClass}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/55 via-espresso/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3 sm:p-4">
                    <span className="font-serif text-sm sm:text-base text-ivory text-left">
                      {photo.caption}
                    </span>
                    <Expand className="h-4 w-4 text-gold-light shrink-0" />
                  </div>
                </button>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption || 'Photo Lightbox'}
            className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/92 backdrop-blur-md p-4 sm:p-8"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery lightbox"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 bg-espresso/70 text-ivory hover:bg-ivory hover:text-espresso transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Previous Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous photo"
              className="absolute left-2 sm:left-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 bg-espresso/70 text-ivory hover:bg-ivory hover:text-espresso transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Image Container */}
            <motion.div
              key={activePhoto.id}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] max-w-4xl flex flex-col items-center"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[75vh] w-auto rounded-2xl object-contain shadow-2xl border border-gold/30"
              />
              <div className="mt-4 flex items-center gap-4 text-center text-ivory">
                <p className="font-serif text-lg sm:text-xl tracking-wide">
                  {activePhoto.caption}
                </p>
                <span className="text-xs text-ivory/70 tracking-widest">
                  {activeIndex + 1} / {galleryImages.length}
                </span>
              </div>
            </motion.div>

            {/* Next Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photo"
              className="absolute right-2 sm:right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 bg-espresso/70 text-ivory hover:bg-ivory hover:text-espresso transition-colors cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
