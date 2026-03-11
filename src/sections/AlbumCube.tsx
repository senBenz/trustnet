import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, ArrowRight, Sparkles } from 'lucide-react';
import { productsConfig, siteConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

const Products = () => {
  // Null check: if config is empty, do not render
  if (productsConfig.products.length === 0) {
    return null;
  }

  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [, setActiveProduct] = useState(0);

  useEffect(() => {
    if (!sectionRef.current || !headerRef.current || !cardsRef.current) return;

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
          },
        }
      );

      // Cards stagger animation
      const cards = cardsRef.current?.querySelectorAll('.product-card');
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 75%',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleWhatsAppClick = (productName: string) => {
    const message = encodeURIComponent(
      `${siteConfig.whatsappMessage}\n\nI'm interested in: ${productName}`
    );
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <section
      id="products"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#0B2D72] py-24 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B2D72] via-[#0a265f] to-[#0B2D72]" />
      
      {/* Animated background elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#0AC4E0]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#0992C2]/10 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <p className="font-mono-custom text-sm text-[#0AC4E0] uppercase tracking-[0.3em] mb-4">
            {productsConfig.sectionLabel}
          </p>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl text-white mb-6">
            {productsConfig.sectionTitle}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#0AC4E0] to-[#0992C2] mx-auto rounded-full" />
        </div>

        {/* Products Grid */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {productsConfig.products.map((product, index) => (
            <div
              key={product.id}
              className="product-card group relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-[#0AC4E0]/50 transition-all duration-500"
              onMouseEnter={() => setActiveProduct(index)}
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#0AC4E0]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative p-6 lg:p-8">
                {/* Product Image */}
                <div className="relative aspect-video rounded-xl overflow-hidden mb-6">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B2D72]/80 to-transparent" />
                  
                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-[#0AC4E0]/20 backdrop-blur-sm text-[#0AC4E0] text-xs font-mono-custom uppercase tracking-wider rounded-full">
                      {product.subtitle}
                    </span>
                  </div>
                </div>

                {/* Product Info */}
                <div className="space-y-4">
                  <h3 className="font-display text-2xl lg:text-3xl text-white group-hover:text-[#0AC4E0] transition-colors duration-300">
                    {product.title}
                  </h3>
                  
                  <p className="text-white/70 text-sm lg:text-base leading-relaxed">
                    {product.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2">
                    {product.features.map((feature, i) => (
                      <span
                        key={i}
                        className="flex items-center gap-1 px-2 py-1 bg-white/5 text-white/60 text-xs rounded-full"
                      >
                        <Check className="w-3 h-3 text-[#0AC4E0]" />
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-3xl text-white">
                        {product.price}
                      </span>
                      <span className="text-white/40 text-sm line-through">
                        {product.originalPrice}
                      </span>
                      <span className="text-white/60 text-xs">/month</span>
                    </div>
                    
                    <button
                      onClick={() => handleWhatsAppClick(product.title)}
                      className="flex items-center gap-2 px-5 py-2.5 bg-[#0AC4E0] text-[#0B2D72] font-display text-sm uppercase tracking-wider rounded-full hover:bg-[#0992C2] transition-colors duration-300 group/btn"
                    >
                      <span>Order Now</span>
                      <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-white/60 text-sm mb-4">
            {productsConfig.scrollHint}
          </p>
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-[#F6E7BC]" />
            <span className="text-[#F6E7BC] text-sm">More services available on request</span>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-12 left-12 w-20 h-px bg-gradient-to-r from-[#0AC4E0]/50 to-transparent" />
      <div className="absolute top-12 left-12 w-px h-20 bg-gradient-to-b from-[#0AC4E0]/50 to-transparent" />
      <div className="absolute bottom-12 right-12 w-20 h-px bg-gradient-to-l from-[#0AC4E0]/50 to-transparent" />
      <div className="absolute bottom-12 right-12 w-px h-20 bg-gradient-to-t from-[#0AC4E0]/50 to-transparent" />
    </section>
  );
};

export default Products;
