import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, Calendar, Clock, Navigation } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { FloralCorner, SectionDivider } from './Ornaments';

export default function Venue() {
  const prefersReducedMotion = useReducedMotion();
  const { venue } = weddingConfig;

  return (
    <section className="py-16 sm:py-24 bg-cream/65 border-y border-gold/20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-gold/35 bg-ivory p-8 sm:p-12 text-center shadow-[0_18px_50px_-15px_rgba(58,46,40,0.12)]"
        >
          <FloralCorner className="pointer-events-none absolute top-3 left-3 w-14 h-14 sm:w-20 sm:h-20 text-gold/35" />
          <FloralCorner
            className="pointer-events-none absolute bottom-3 right-3 w-14 h-14 sm:w-20 sm:h-20 text-gold/35"
            flipX
            flipY
          />

          <div className="relative z-10">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-sage">
              The Wedding Venue
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-medium text-espresso">
              {venue.name}
            </h2>

            <SectionDivider className="my-5" />

            <p className="mx-auto max-w-md text-sm sm:text-base leading-relaxed text-taupe flex items-start justify-center gap-2">
              <MapPin className="h-4 w-4 text-gold-dark shrink-0 mt-1" />
              <span>{venue.address}</span>
            </p>

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm text-espresso">
              <div className="inline-flex items-center gap-2">
                <Calendar className="h-4 w-4 text-gold-dark" />
                <span className="font-medium">{venue.date}</span>
              </div>
              <span className="hidden sm:inline text-gold/60">•</span>
              <div className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-gold-dark" />
                <span>{venue.time}</span>
              </div>
            </div>

            {venue.note && (
              <p className="mt-4 text-xs text-taupe/80 max-w-md mx-auto">{venue.note}</p>
            )}

            <div className="mt-8">
              <a
                href={venue.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-espresso px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-ivory shadow-md shadow-espresso/15 hover:bg-gold-dark transition-colors"
              >
                <Navigation className="h-4 w-4 text-gold-light" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
