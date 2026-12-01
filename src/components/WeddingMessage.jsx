import { motion, useReducedMotion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';
import { SectionDivider } from './Ornaments';

export default function WeddingMessage() {
  const prefersReducedMotion = useReducedMotion();
  const { wedding, couple } = weddingConfig;

  return (
    <section className="py-14 sm:py-20 bg-cream/65 border-y border-gold/20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.3em] text-sage">
            With Warmth &amp; Blessings
          </p>

          <SectionDivider className="my-5" />

          <blockquote className="font-serif text-2xl sm:text-3xl lg:text-[2rem] italic font-normal leading-relaxed text-espresso">
            &ldquo;{wedding.weddingMessage}&rdquo;
          </blockquote>

          <p className="mt-6 font-script text-3xl text-gold-dark">
            {couple.brideName} &amp; {couple.groomName}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
