import React from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import MobileStickyCTA from './components/layout/MobileStickyCTA';
import FormPopup from './components/shared/FormPopup';
import Hero from './components/sections/Hero';
import { TrustTicker, ValuesTicker } from './components/sections/Tickers';
import Reviews from './components/sections/Reviews';
import About from './components/sections/About';
import Services from './components/sections/Services';
import WhyChooseUs from './components/sections/WhyChooseUs';
import Process from './components/sections/Process';
import Gallery from './components/sections/Gallery';
import FAQ from './components/sections/FAQ';
import ServiceAreasMap from './components/sections/ServiceAreasMap';
import FinalCTA from './components/sections/FinalCTA';

function App() {
  const [isFormOpen, setIsFormOpen] = React.useState(false);

  return (
    <div className="min-h-screen flex flex-col pt-0 bg-obsidian text-ivory">
      <Navbar onQuoteClick={() => setIsFormOpen(true)} />

      <main className="flex-grow w-full overflow-hidden">
        <Hero onQuoteClick={() => setIsFormOpen(true)} />
        <TrustTicker />
        <Reviews />
        <About />
        <Services />
        <WhyChooseUs />
        <ValuesTicker />
        <Process />
        <Gallery />
        <FAQ />
        <ServiceAreasMap />
        <FinalCTA onQuoteClick={() => setIsFormOpen(true)} />
      </main>

      <Footer />

      <MobileStickyCTA onQuoteClick={() => setIsFormOpen(true)} />

      <FormPopup isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </div>
  );
}

export default App;
