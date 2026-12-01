import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { MandalaWatermark, SectionDivider } from './Ornaments';

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const { couple, wedding } = weddingConfig;

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-8 pb-16 sm:pt-14 sm:pb-24 lg:py-20"
    >
      {/* Background Ambient Mandala */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 opacity-60">
        <MandalaWatermark className="w-[460px] h-[460px] sm:w-[620px] sm:h-[620px] text-gold/10" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Text Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 text-center lg:text-left order-2 lg:order-1"
          >
            <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.28em] text-sage">
              {wedding.familyLead}
            </p>

            <h1 className="mt-4 font-serif text-5xl sm:text-6xl lg:text-7xl font-medium tracking-tight text-espresso leading-[1.06]">
              <span>{couple.brideName}</span>
              <span className="block sm:inline font-script text-4xl sm:text-5xl lg:text-6xl text-gold mx-2 sm:mx-3 my-1 sm:my-0">
                &amp;
              </span>
              <span>{couple.groomName}</span>
            </h1>

            <SectionDivider className="my-6 lg:justify-start" />

            <p className="mx-auto lg:mx-0 max-w-md text-sm sm:text-base leading-relaxed text-taupe">
              Request the pleasure of your company as we celebrate our love, traditions, and the
              beginning of forever.
            </p>

            {/* Date & Location Badges */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-5">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-gold/30 bg-cream/80 px-5 py-2.5 text-xs sm:text-sm font-medium text-espresso">
                <Calendar className="h-4 w-4 text-gold-dark shrink-0" />
                <span className="tracking-wider uppercase">{wedding.displayDate}</span>
              </div>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-gold/30 bg-cream/80 px-5 py-2.5 text-xs sm:text-sm font-medium text-espresso">
                <MapPin className="h-4 w-4 text-sage shrink-0" />
                <span>{wedding.locationShort}</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <a
                href="#rsvp"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-espresso px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-ivory shadow-md shadow-espresso/15 hover:bg-gold-dark transition-colors"
              >
                RSVP Now
              </a>
              <a
                href="#events"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-gold/50 bg-ivory px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-espresso hover:bg-cream transition-colors"
              >
                View Celebrations
              </a>
            </div>
          </motion.div>

          {/* Hero Couple Portrait Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 order-1 lg:order-2 flex justify-center"
          >
            <div className="relative w-full max-w-md lg:max-w-lg">
              {/* Decorative Offset Arch Border */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 sm:-inset-4 arch-frame border border-gold/35"
              />
              <div className="relative overflow-hidden arch-frame bg-champagne/40 shadow-[0_24px_60px_-15px_rgba(58,46,40,0.2)] aspect-[3/4]">
                <img
                  src={couple.heroImage}
                  alt={`${couple.brideName} and ${couple.groomName} wedding portrait`}
                  className="h-full w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/25 via-transparent to-transparent" />
              </div>

              {/* Subtle Floating Hashtag Pill */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-gold/35 bg-ivory/95 px-5 py-2 shadow-md backdrop-blur-sm">
                <span className="font-serif text-sm italic tracking-wide text-espresso">
                  {wedding.hashtag}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
