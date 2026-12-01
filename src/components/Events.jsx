import { motion, useReducedMotion } from 'framer-motion';
import { Sun, Leaf, Music, Sparkles, Wine, Calendar, Clock, MapPin, ExternalLink } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { SectionDivider } from './Ornaments';

const EVENT_ICONS = {
  sun: Sun,
  leaf: Leaf,
  music: Music,
  sparkles: Sparkles,
  wine: Wine,
};

export default function Events() {
  const prefersReducedMotion = useReducedMotion();
  const { events } = weddingConfig;

  return (
    <section id="events" className="py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-sage">
            Wedding Itinerary
          </p>
          <h2 className="mt-2 font-serif text-4xl sm:text-5xl font-medium text-espresso">
            The Celebrations
          </h2>
          <SectionDivider className="mt-4" />
          <p className="mt-4 text-sm sm:text-base text-taupe">
            Join us as we celebrate every sacred ritual, melody, and joyful evening together.
          </p>
        </div>

        {/* Vertical Timeline Cards */}
        <div className="relative mt-12 space-y-6 sm:space-y-8">
          {/* Center Timeline Rule on Desktop */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 top-4 bottom-4 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-gold/40 to-transparent"
          />

          {events.map((event, index) => {
            const IconComponent = EVENT_ICONS[event.icon] || Sparkles;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={event.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                className={`relative flex flex-col md:flex-row items-center ${
                  isEven ? 'md:justify-start' : 'md:justify-end'
                }`}
              >
                {/* Timeline Dot on Desktop */}
                <div
                  aria-hidden="true"
                  className="hidden md:flex absolute left-1/2 -translate-x-1/2 h-10 w-10 items-center justify-center rounded-full border border-gold/45 bg-ivory shadow-sm z-10"
                >
                  <IconComponent className="h-4 w-4 text-gold-dark" />
                </div>

                {/* Event Card */}
                <article className="w-full md:w-[calc(50%-2.25rem)] rounded-3xl border border-gold/25 bg-ivory/95 p-6 sm:p-8 shadow-[0_12px_36px_-15px_rgba(58,46,40,0.08)] hover:border-gold/50 transition-colors">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="flex md:hidden h-10 w-10 items-center justify-center rounded-full border border-gold/35 bg-cream text-gold-dark shrink-0">
                        <IconComponent className="h-4 w-4" />
                      </span>
                      <h3 className="font-serif text-2xl sm:text-3xl font-medium uppercase tracking-wider text-espresso">
                        {event.name}
                      </h3>
                    </div>
                    <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-dark bg-cream/90 px-3 py-1 rounded-full border border-gold/20">
                      0{index + 1}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-taupe">{event.description}</p>

                  <dl className="mt-5 space-y-2 border-t border-gold/15 pt-4 text-xs sm:text-sm text-espresso">
                    <div className="flex items-center gap-2.5">
                      <Calendar className="h-4 w-4 text-gold-dark shrink-0" />
                      <dt className="sr-only">Date</dt>
                      <dd className="font-medium">{event.date}</dd>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Clock className="h-4 w-4 text-gold-dark shrink-0" />
                      <dt className="sr-only">Time</dt>
                      <dd>{event.time}</dd>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <MapPin className="h-4 w-4 text-sage shrink-0" />
                      <dt className="sr-only">Venue</dt>
                      <dd>{event.venue}</dd>
                    </div>
                  </dl>

                  {event.attire && (
                    <p className="mt-3 text-xs italic text-sage">
                      Dress Note: {event.attire}
                    </p>
                  )}

                  {event.mapsUrl && (
                    <div className="mt-5">
                      <a
                        href={event.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-gold/40 bg-cream/70 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-espresso hover:bg-espresso hover:text-ivory transition-colors"
                      >
                        <span>Get Directions</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}
                </article>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
