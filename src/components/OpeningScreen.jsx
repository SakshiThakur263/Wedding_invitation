import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { FloralCorner, MandalaWatermark, SectionDivider } from './Ornaments';

export default function OpeningScreen({ onOpen }) {
  const prefersReducedMotion = useReducedMotion();
  const { couple, wedding } = weddingConfig;

  return (
    <motion.div
      key="opening-screen"
      initial={{ opacity: 1 }}
      exit={
        prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 1.04, filter: 'blur(4px)' }
      }
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-paper-texture px-4 py-6 sm:p-8 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Cover"
    >
      {/* Subtle Mandala Backdrop */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <motion.div
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
        >
          <MandalaWatermark className="w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] text-gold/15" />
        </motion.div>
      </div>

      {/* Physical Invitation Card Container */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-lg rounded-2xl border border-gold/35 bg-ivory/90 px-6 py-12 sm:px-12 sm:py-16 text-center shadow-[0_24px_70px_-15px_rgba(58,46,40,0.14)] backdrop-blur-sm"
      >
        {/* Inner Hairline Frame */}
        <div className="pointer-events-none absolute inset-3 rounded-xl border border-gold/20" />

        {/* Floral Corners */}
        <FloralCorner className="pointer-events-none absolute top-3 left-3 w-16 h-16 sm:w-20 sm:h-20 text-gold/45" />
        <FloralCorner
          className="pointer-events-none absolute top-3 right-3 w-16 h-16 sm:w-20 sm:h-20 text-gold/45"
          flipX
        />
        <FloralCorner
          className="pointer-events-none absolute bottom-3 left-3 w-16 h-16 sm:w-20 sm:h-20 text-gold/45"
          flipY
        />
        <FloralCorner
          className="pointer-events-none absolute bottom-3 right-3 w-16 h-16 sm:w-20 sm:h-20 text-gold/45"
          flipX
          flipY
        />

        <div className="relative z-10 flex flex-col items-center">
          {/* Monogram Seal */}
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-cream/80 shadow-inner">
            <span className="font-serif text-xl italic tracking-wider text-gold-dark">
              {couple.initials}
            </span>
          </div>

          <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.34em] text-sage">
            {wedding.invitationLabel}
          </p>

          <SectionDivider className="my-5" />

          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-wide text-espresso leading-tight uppercase">
            {couple.brideName}
            <span className="block font-script text-3xl sm:text-4xl normal-case text-gold my-1">
              &amp;
            </span>
            {couple.groomName}
          </h1>

          <p className="mt-6 text-xs sm:text-sm font-medium uppercase tracking-[0.28em] text-taupe">
            {wedding.displayDate}
          </p>
          <p className="mt-1.5 text-xs text-taupe/80 tracking-wider">
            {wedding.locationShort}
          </p>

          <motion.button
            type="button"
            onClick={onOpen}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            className="mt-9 inline-flex items-center gap-2.5 rounded-full border border-gold-dark/20 bg-espresso px-8 py-3.5 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-ivory shadow-lg shadow-espresso/15 transition-colors hover:bg-gold-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory cursor-pointer"
          >
            <Sparkles className="h-4 w-4 text-gold-light" />
            <span>Open Invitation</span>
          </motion.button>

          <p className="mt-4 text-[11px] text-taupe/70">
            Tap to enter &amp; play gentle background music
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
