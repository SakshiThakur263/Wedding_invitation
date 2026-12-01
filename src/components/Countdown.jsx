import { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';
import { SectionDivider } from './Ornaments';

function calculateTimeLeft(targetDateISO) {
  const target = new Date(targetDateISO).getTime();
  const now = Date.now();
  const diff = target - now;

  if (Number.isNaN(target) || diff <= 0) {
    return { isPast: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    isPast: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function padTwo(value) {
  return String(value).padStart(2, '0');
}

export default function Countdown() {
  const prefersReducedMotion = useReducedMotion();
  const { wedding } = weddingConfig;
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(wedding.dateISO));

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(wedding.dateISO));
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(wedding.dateISO));
    }, 1000);
    return () => clearInterval(timer);
  }, [wedding.dateISO]);

  const units = [
    { label: 'Days', value: String(timeLeft.days) },
    { label: 'Hours', value: padTwo(timeLeft.hours) },
    { label: 'Minutes', value: padTwo(timeLeft.minutes) },
    { label: 'Seconds', value: padTwo(timeLeft.seconds) },
  ];

  return (
    <section className="py-16 sm:py-24 bg-cream/70 border-y border-gold/20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-sage">
            Save The Date
          </p>

          {/* Editorial Stacked Date */}
          <div className="mt-6 flex flex-col items-center">
            <span className="font-serif text-6xl sm:text-7xl font-medium text-espresso leading-none">
              {wedding.dayNumber}
            </span>
            <span className="mt-2 text-sm sm:text-base font-medium uppercase tracking-[0.42em] text-gold-dark">
              {wedding.monthName}
            </span>
            <span className="mt-1 font-serif text-2xl sm:text-3xl tracking-[0.28em] text-taupe">
              {wedding.yearNumber}
            </span>
          </div>

          <SectionDivider className="my-8" />

          {timeLeft.isPast ? (
            <div className="mx-auto max-w-lg rounded-2xl border border-gold/30 bg-ivory/90 px-6 py-8 shadow-sm">
              <p className="font-serif text-2xl sm:text-3xl italic text-espresso">
                Our Celebration Has Arrived
              </p>
              <p className="mt-2 text-sm text-taupe leading-relaxed">
                {wedding.postWeddingMessage}
              </p>
            </div>
          ) : (
            <div
              aria-label="Countdown to wedding"
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 max-w-2xl mx-auto"
            >
              {units.map((unit) => (
                <div
                  key={unit.label}
                  className="rounded-2xl border border-gold/30 bg-ivory/95 px-4 py-5 sm:py-6 shadow-[0_10px_30px_-12px_rgba(58,46,40,0.08)]"
                >
                  <div className="font-serif text-4xl sm:text-5xl font-medium text-espresso tabular-nums">
                    {unit.value}
                  </div>
                  <div className="mt-1.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.24em] text-sage">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
