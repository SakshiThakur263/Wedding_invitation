import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Couple', href: '#couple' },
  { label: 'Events', href: '#events' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Story', href: '#story' },
  { label: 'RSVP', href: '#rsvp' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { couple } = weddingConfig;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-ivory/90 backdrop-blur-md border-b border-gold/20 shadow-sm'
          : 'bg-ivory/70 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          className="font-serif text-xl sm:text-2xl font-medium tracking-wider text-espresso hover:text-gold-dark transition-colors"
        >
          {couple.brideName} <span className="font-script text-gold">&amp;</span> {couple.groomName}
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs font-medium uppercase tracking-[0.2em] text-taupe hover:text-espresso transition-colors py-2"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href="#rsvp"
          className="hidden md:inline-flex items-center rounded-full border border-gold/50 bg-cream/80 px-5 py-2 text-xs font-medium uppercase tracking-[0.18em] text-espresso hover:bg-espresso hover:text-ivory transition-colors"
        >
          Confirm RSVP
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex md:hidden items-center justify-center rounded-full border border-gold/35 bg-cream/70 p-2.5 text-espresso hover:bg-champagne/60 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden border-t border-gold/20 bg-ivory/95 backdrop-blur-md"
          >
            <ul className="flex flex-col px-4 py-4 space-y-1">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={handleLinkClick}
                    className="flex min-h-[44px] items-center justify-between rounded-xl px-4 text-sm font-medium uppercase tracking-[0.18em] text-espresso hover:bg-cream transition-colors"
                  >
                    <span>{item.label}</span>
                    <span className="text-gold text-xs">✦</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
