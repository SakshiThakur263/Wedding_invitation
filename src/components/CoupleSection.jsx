import { motion, useReducedMotion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';
import { SectionDivider } from './Ornaments';

function PersonCard({ role, name, fullName, parents, bio, image, delay = 0 }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center text-center rounded-3xl border border-gold/25 bg-ivory/90 p-6 sm:p-8 shadow-[0_14px_40px_-15px_rgba(58,46,40,0.08)]"
    >
      <p className="text-xs font-medium uppercase tracking-[0.3em] text-sage">{role}</p>

      <div className="mt-5 relative w-56 sm:w-64 aspect-[3/4] overflow-hidden arch-frame border border-gold/30 bg-champagne/30 shadow-md">
        <img
          src={image}
          alt={`${fullName} — ${role}`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
        />
      </div>

      <h3 className="mt-6 font-serif text-3xl sm:text-4xl font-medium tracking-wide text-espresso uppercase">
        {name}
      </h3>
      <p className="mt-2 text-xs sm:text-sm font-medium text-gold-dark tracking-wide">
        {parents}
      </p>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-taupe">{bio}</p>
    </motion.article>
  );
}

export default function CoupleSection() {
  const { couple } = weddingConfig;

  return (
    <section id="couple" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-sage">
            The Bride &amp; Groom
          </p>
          <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-medium text-espresso">
            Two Hearts, One Promise
          </h2>
          <SectionDivider className="mt-4" />
        </div>

        <div className="mt-12 grid grid-cols-1 items-center gap-8 md:grid-cols-11 lg:gap-10">
          <div className="md:col-span-5">
            <PersonCard
              role="Bride"
              name={couple.brideName}
              fullName={couple.brideFullName}
              parents={couple.brideParents}
              bio={couple.brideBio}
              image={couple.brideImage}
            />
          </div>

          {/* Center Ampersand */}
          <div className="md:col-span-1 flex items-center justify-center py-2">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-cream/90 shadow-sm">
              <span className="font-script text-3xl text-gold-dark">&amp;</span>
            </div>
          </div>

          <div className="md:col-span-5">
            <PersonCard
              role="Groom"
              name={couple.groomName}
              fullName={couple.groomFullName}
              parents={couple.groomParents}
              bio={couple.groomBio}
              image={couple.groomImage}
              delay={0.12}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
