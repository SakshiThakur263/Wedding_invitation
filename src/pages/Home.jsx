import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import WeddingMessage from '../components/WeddingMessage';
import CoupleSection from '../components/CoupleSection';
import Countdown from '../components/Countdown';
import Events from '../components/Events';
import Venue from '../components/Venue';
import Story from '../components/Story';
import Gallery from '../components/Gallery';
import RSVP from '../components/RSVP';
import Footer from '../components/Footer';
import { FloatingPetals } from '../components/Ornaments';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-paper-texture text-espresso">
      <FloatingPetals />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <WeddingMessage />
        <CoupleSection />
        <Countdown />
        <Events />
        <Venue />
        <Gallery />
        <Story />
        <RSVP />
      </main>
      <Footer />
    </div>
  );
}
