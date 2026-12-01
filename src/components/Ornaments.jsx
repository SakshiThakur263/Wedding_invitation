import { motion, useReducedMotion } from 'framer-motion';

export function MandalaWatermark({ className = 'w-72 h-72 text-gold/15' }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="100" cy="100" r="92" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 4" />
      <circle cx="100" cy="100" r="76" stroke="currentColor" strokeWidth="0.75" />
      <circle cx="100" cy="100" r="56" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 3" />
      <circle cx="100" cy="100" r="34" stroke="currentColor" strokeWidth="0.75" />
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 30} 100 100)`}>
          <path
            d="M100 14 C108 32, 108 48, 100 62 C92 48, 92 32, 100 14 Z"
            stroke="currentColor"
            strokeWidth="0.7"
          />
          <circle cx="100" cy="10" r="1.5" fill="currentColor" />
        </g>
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 45} 100 100)`}>
          <path
            d="M100 48 C105 58, 105 68, 100 76 C95 68, 95 58, 100 48 Z"
            stroke="currentColor"
            strokeWidth="0.65"
          />
        </g>
      ))}
    </svg>
  );
}

export function FloralCorner({ className = 'w-28 h-28 text-gold/40', flipX = false, flipY = false }) {
  const scaleX = flipX ? -1 : 1;
  const scaleY = flipY ? -1 : 1;

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ transform: `scale(${scaleX}, ${scaleY})` }}
    >
      <path
        d="M12 108 C14 66, 36 30, 104 14"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M22 86 C34 74, 48 70, 62 74 C48 82, 34 86, 22 86 Z"
        stroke="currentColor"
        strokeWidth="0.9"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M44 52 C52 38, 66 32, 82 34 C70 46, 56 52, 44 52 Z"
        stroke="currentColor"
        strokeWidth="0.9"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M24 54 C14 42, 14 28, 22 18 C28 30, 28 42, 24 54 Z"
        stroke="currentColor"
        strokeWidth="0.9"
        fill="currentColor"
        fillOpacity="0.06"
      />
      <circle cx="104" cy="14" r="2.2" fill="currentColor" />
      <circle cx="12" cy="108" r="2.2" fill="currentColor" />
      <circle cx="38" cy="36" r="1.5" fill="currentColor" />
      <circle cx="72" cy="24" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function SectionDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-gold/50" />
      <svg viewBox="0 0 36 20" className="w-8 h-4 text-gold" fill="none">
        <path
          d="M18 2 C21 7, 21 13, 18 18 C15 13, 15 7, 18 2 Z"
          stroke="currentColor"
          strokeWidth="1.1"
          fill="currentColor"
          fillOpacity="0.15"
        />
        <path
          d="M18 14 C23 11, 28 11, 33 14 C27 16, 22 16, 18 14 Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M18 14 C13 11, 8 11, 3 14 C9 16, 14 16, 18 14 Z"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
      <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-gold/50" />
    </div>
  );
}

export function FloatingPetals() {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return null;

  const petals = [
    { left: '8%', delay: 0, duration: 14, size: 12 },
    { left: '26%', delay: 3, duration: 16, size: 10 },
    { left: '68%', delay: 1.5, duration: 15, size: 11 },
    { left: '88%', delay: 4.5, duration: 17, size: 9 },
  ];

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {petals.map((petal, idx) => (
        <motion.div
          key={idx}
          initial={{ y: -40, opacity: 0, rotate: 0 }}
          animate={{
            y: ['0vh', '105vh'],
            x: [0, idx % 2 === 0 ? 24 : -24, 0],
            opacity: [0, 0.35, 0.35, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: petal.duration,
            repeat: Infinity,
            delay: petal.delay,
            ease: 'linear',
          }}
          style={{ left: petal.left, width: petal.size, height: petal.size }}
          className="absolute top-0 rounded-tl-full rounded-br-full bg-gold-light/40 blur-[0.3px]"
        />
      ))}
    </div>
  );
}
