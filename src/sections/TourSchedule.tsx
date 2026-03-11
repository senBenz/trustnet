import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageCircle, ChevronDown } from 'lucide-react';
import { faqConfig, siteConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

const FAQ = () => {
  // Null check: if config is empty, do not render
  if (faqConfig.faqItems.length === 0 && !faqConfig.sectionTitle) {
    return null;
  }

  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeFAQ, setActiveFAQ] = useState<number | null>(0);
  const [isVisible, setIsVisible] = useState(false);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 80%',
      onEnter: () => setIsVisible(true),
    });

    scrollTriggerRef.current = st;

    return () => {
      st.kill();
    };
  }, []);

  useEffect(() => {
    if (!isVisible || !contentRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current?.querySelectorAll('.faq-item') || [],
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isVisible]);

  const toggleFAQ = (index: number) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(siteConfig.whatsappMessage);
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${message}`, '_blank');
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'ordering':
        return faqConfig.categoryLabels.ordering;
      case 'delivery':
        return faqConfig.categoryLabels.delivery;
      case 'support':
        return faqConfig.categoryLabels.support;
      case 'payment':
        return faqConfig.categoryLabels.payment;
      default:
        return category;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'ordering':
        return 'text-[#0AC4E0] bg-[#0AC4E0]/10';
      case 'delivery':
        return 'text-emerald-500 bg-emerald-500/10';
      case 'support':
        return 'text-amber-500 bg-amber-500/10';
      case 'payment':
        return 'text-purple-500 bg-purple-500/10';
      default:
        return 'text-gray-500 bg-gray-500/10';
    }
  };

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#F6E7BC] py-20 overflow-hidden"
    >
      {/* Background visual */}
      {faqConfig.visualImage && (
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-30">
          <img
            src={faqConfig.visualImage}
            alt="FAQ"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F6E7BC] to-transparent" />
        </div>
      )}

      {/* Content container */}
      <div ref={contentRef} className="relative z-20 max-w-5xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="mb-16 text-center">
          <p className="font-mono-custom text-xs text-[#0B2D72]/60 uppercase tracking-wider mb-2">
            {faqConfig.sectionLabel}
          </p>
          <h2 className="font-display text-5xl md:text-7xl text-[#0B2D72]">
            {faqConfig.sectionTitle}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#0992C2] to-[#0AC4E0] mx-auto mt-6 rounded-full" />
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqConfig.faqItems.map((faq, index) => {
            const isActive = activeFAQ === index;

            return (
              <div
                key={faq.id}
                className="faq-item group relative rounded-xl bg-white/70 backdrop-blur-sm border border-[#0B2D72]/10 overflow-hidden transition-all duration-300"
              >
                {/* Question header */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-6 flex items-start gap-4 text-left"
                >
                  {/* Question number */}
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#0B2D72] flex items-center justify-center">
                    <span className="font-mono-custom text-sm text-white">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Question content */}
                  <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(faq.category)}`}>
                        {getCategoryLabel(faq.category)}
                      </span>
                    </div>
                    <h3 className="font-display text-lg text-[#0B2D72] pr-8">
                      {faq.question}
                    </h3>
                  </div>

                  {/* Toggle icon */}
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full border border-[#0B2D72]/20 flex items-center justify-center transition-all duration-300 ${isActive ? 'bg-[#0B2D72] border-[#0B2D72]' : ''}`}>
                    <ChevronDown className={`w-4 h-4 text-[#0B2D72] transition-transform duration-300 ${isActive ? 'rotate-180 text-white' : ''}`} />
                  </div>
                </button>

                {/* Answer content */}
                <div
                  className={`overflow-hidden transition-all duration-500 ${isActive ? 'max-h-48' : 'max-h-0'}`}
                >
                  <div className="px-6 pb-6 pl-20">
                    <p className="text-[#0B2D72]/70 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>

                {/* Active indicator */}
                <div className={`absolute left-0 top-0 bottom-0 w-1 bg-[#0AC4E0] transition-all duration-300 ${isActive ? 'opacity-100' : 'opacity-0'}`} />
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="font-mono-custom text-sm text-[#0B2D72]/60 mb-4">
            {faqConfig.bottomNote}
          </p>
          <button
            onClick={handleWhatsAppClick}
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#0B2D72] text-white font-display text-sm uppercase tracking-wider rounded-full hover:bg-[#0992C2] transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            {faqConfig.bottomCtaText}
          </button>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#0B2D72]/20 to-transparent" />
      <div className="absolute top-20 left-12 w-20 h-px bg-gradient-to-r from-[#0B2D72]/30 to-transparent" />
      <div className="absolute top-20 left-12 w-px h-20 bg-gradient-to-b from-[#0B2D72]/30 to-transparent" />
    </section>
  );
};

export default FAQ;
