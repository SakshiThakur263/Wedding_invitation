import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { FloralCorner, SectionDivider } from './Ornaments';

export default function RSVP() {
  const prefersReducedMotion = useReducedMotion();
  const { rsvp, couple } = weddingConfig;

  const cleanedWhatsapp = rsvp.whatsappNumber.replace(/[^\d]/g, '');
  const prefilledWhatsappText = rsvp.whatsappMessageTemplate
    .replace('{bride}', couple.brideName)
    .replace('{groom}', couple.groomName);
  const whatsappUrl = `https://wa.me/${cleanedWhatsapp}?text=${encodeURIComponent(
    prefilledWhatsappText
  )}`;

  return (
    <section id="rsvp" className="py-16 sm:py-24">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-gold/35 bg-cream/65 px-6 py-12 sm:p-14 text-center shadow-[0_20px_50px_-15px_rgba(58,46,40,0.12)]"
        >
          <FloralCorner className="pointer-events-none absolute top-3 left-3 w-14 h-14 sm:w-20 sm:h-20 text-gold/35" />
          <FloralCorner
            className="pointer-events-none absolute top-3 right-3 w-14 h-14 sm:w-20 sm:h-20 text-gold/35"
            flipX
          />
          <FloralCorner
            className="pointer-events-none absolute bottom-3 left-3 w-14 h-14 sm:w-20 sm:h-20 text-gold/35"
            flipY
          />
          <FloralCorner
            className="pointer-events-none absolute bottom-3 right-3 w-14 h-14 sm:w-20 sm:h-20 text-gold/35"
            flipX
            flipY
          />

          <div className="relative z-10 flex flex-col items-center">
            <p className="text-xs font-medium uppercase tracking-[0.35em] text-sage">
              {rsvp.heading}
            </p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-medium text-espresso">
              RSVP
            </h2>
            <SectionDivider className="mt-4" />
            <p className="mt-4 text-sm sm:text-base font-medium text-espresso/85">
              {rsvp.subheading}
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-taupe">
              We would be delighted to celebrate with you. Tap below to confirm your presence with
              our families on WhatsApp.
            </p>

            <div className="mt-8">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-espresso px-9 py-3.5 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-ivory shadow-lg shadow-espresso/15 hover:bg-gold-dark transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-gold-light" />
                <span>{rsvp.whatsappButtonLabel}</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
