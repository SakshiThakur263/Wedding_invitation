import { Heart } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { SectionDivider } from './Ornaments';

export default function Footer() {
  const { couple, wedding } = weddingConfig;

  return (
    <footer className="border-t border-gold/25 bg-cream/80 py-12 sm:py-16 text-center">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-ivory shadow-sm">
          <span className="font-serif text-lg italic text-gold-dark">{couple.initials}</span>
        </div>

        <h2 className="mt-5 font-serif text-3xl sm:text-4xl font-medium text-espresso">
          {couple.brideName} <span className="font-script text-gold">&amp;</span> {couple.groomName}
        </h2>

        <p className="mt-2 text-xs uppercase tracking-[0.28em] text-taupe">
          {wedding.displayDate} · {wedding.locationShort}
        </p>

        <SectionDivider className="my-6" />

        <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center gap-5 text-xs uppercase tracking-[0.2em] text-taupe">
          <a href="#home" className="hover:text-espresso transition-colors">
            Home
          </a>
          <a href="#couple" className="hover:text-espresso transition-colors">
            Couple
          </a>
          <a href="#events" className="hover:text-espresso transition-colors">
            Events
          </a>
          <a href="#gallery" className="hover:text-espresso transition-colors">
            Gallery
          </a>
          <a href="#story" className="hover:text-espresso transition-colors">
            Story
          </a>
          <a href="#rsvp" className="hover:text-espresso transition-colors">
            RSVP
          </a>
        </nav>

        <p className="mt-8 inline-flex items-center gap-1.5 text-xs text-taupe/80">
          <span>Crafted with</span>
          <Heart className="h-3.5 w-3.5 text-gold-dark fill-gold-dark/30" />
          <span>for {wedding.hashtag}</span>
        </p>
      </div>
    </footer>
  );
}
