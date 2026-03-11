import { useEffect } from 'react';
import './index.css';
import useLenis from './hooks/useLenis';
import { siteConfig } from './config';
import Hero from './sections/Hero';
import Products from './sections/AlbumCube';
import Features from './sections/ParallaxGallery';
import FAQ from './sections/TourSchedule';
import Footer from './sections/Footer';
import { MessageCircle } from 'lucide-react';

function App() {
  // Initialize Lenis smooth scrolling
  useLenis();

  useEffect(() => {
    // Set page title from config
    if (siteConfig.title) {
      document.title = siteConfig.title;
    }

    // Add viewport meta for better mobile experience
    const metaViewport = document.querySelector('meta[name="viewport"]');
    if (metaViewport) {
      metaViewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
    }
  }, []);

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(siteConfig.whatsappMessage);
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <main className="relative w-full min-h-screen bg-[#0B2D72] overflow-x-hidden">
      {/* Hero Section - Immersive landing */}
      <Hero />

      {/* Products Section - Premium digital subscriptions */}
      <Products />

      {/* Features Section - Why choose TrustNet */}
      <Features />

      {/* FAQ Section - Common questions */}
      <FAQ />

      {/* Footer / Contact Section */}
      <Footer />

      {/* Sticky Mobile WhatsApp CTA - small button bottom-right */}
      <div className="fixed bottom-4 right-4 z-50 md:hidden">
        <button
          onClick={handleWhatsAppClick}
          aria-label="Commander sur WhatsApp"
          className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg shadow-[#25D366]/40 hover:shadow-xl hover:shadow-[#25D366]/50 active:scale-95 transition-all"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      </div>

      {/* Desktop floating WhatsApp button */}
      <div className="fixed bottom-8 right-8 z-50 hidden md:block">
        <button
          onClick={handleWhatsAppClick}
          className="group flex items-center gap-3 px-5 py-3 bg-[#25D366] text-white rounded-full shadow-lg shadow-[#25D366]/30 hover:shadow-xl hover:shadow-[#25D366]/40 transition-all"
        >
          <MessageCircle className="w-6 h-6" />
          <span className="font-display text-sm uppercase tracking-wider max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap">
            Chat on WhatsApp
          </span>
        </button>
      </div>
    </main>
  );
}

export default App;
