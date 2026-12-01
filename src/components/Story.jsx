import { motion, useReducedMotion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';
import { SectionDivider } from './Ornaments';

export default function Story() {
  const prefersReducedMotion = useReducedMotion();
  const { story } = weddingConfig;

  return (
    <section id="story" className="py-16 sm:py-24 bg-cream/65 border-y border-gold/20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-sage">
            Our Journey
          </p>
          <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-medium text-espresso">
            Our Story
          </h2>
          <SectionDivider className="mt-4" />
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {story.map((chapter, idx) => (
            <motion.article
              key={chapter.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col sm:flex-row items-center gap-5 rounded-3xl border border-gold/25 bg-ivory p-5 sm:p-6 shadow-[0_12px_32px_-16px_rgba(58,46,40,0.09)]"
            >
              <div className="w-full sm:w-36 sm:h-44 aspect-[4/3] sm:aspect-auto shrink-0 overflow-hidden rounded-2xl border border-gold/20 bg-champagne/30">
                <img
                  src={chapter.image}
                  alt={chapter.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="text-center sm:text-left">
                <span className="inline-block text-[11px] font-medium uppercase tracking-[0.24em] text-gold-dark">
                  {chapter.date}
                </span>
                <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-espresso">
                  {chapter.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-taupe">{chapter.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
