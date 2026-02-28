import { useEffect, useRef, useState } from 'react';
import { Scissors, Palette, Sparkles, Heart, Crown, ArrowRight } from 'lucide-react';

interface Service {
  icon: React.ElementType;
  title: string;
  description: string;
  price: string;
  image: string;
}

const services: Service[] = [
  {
    icon: Scissors,
    title: 'Haircut & Styling',
    description: 'Precision cuts and expert styling tailored to your face shape and lifestyle.',
    price: 'From $65',
    image: '/images/haircut-service.jpg',
  },
  {
    icon: Palette,
    title: 'Hair Coloring',
    description: 'From subtle highlights to bold transformations, using premium color products.',
    price: 'From $120',
    image: '/images/hair-coloring.jpg',
  },
  {
    icon: Sparkles,
    title: 'Makeup',
    description: 'Professional makeup for any occasion, from natural beauty to glamorous looks.',
    price: 'From $85',
    image: '/images/makeup.jpg',
  },
  {
    icon: Heart,
    title: 'Facial & Skin Care',
    description: 'Rejuvenating facials and treatments for radiant, healthy-looking skin.',
    price: 'From $95',
    image: '/images/facial-treatment.jpg',
  },
  {
    icon: Crown,
    title: 'Spa & Wellness',
    description: 'Relaxing spa treatments to pamper your body and soothe your mind.',
    price: 'From $150',
    image: '/images/spa-treatment.jpg',
  },
  {
    icon: Sparkles,
    title: 'Manicure & Pedicure',
    description: 'Luxury nail services with meticulous attention to detail and hygiene.',
    price: 'From $45',
    image: '/images/manicure.jpg',
  },
];

const Services = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-[#FAF9F7] overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#E8E3DA]/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#C9A962]/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span
            className={`inline-block font-body text-sm text-[#C9A962] tracking-widest uppercase mb-4 transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionTimingFunction: 'var(--ease-expo-out)' }}
          >
            What We Offer
          </span>
          <h2
            className={`font-display text-4xl lg:text-5xl text-[#343432] mb-4 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{
              transitionDelay: '100ms',
              transitionTimingFunction: 'var(--ease-expo-out)',
            }}
          >
            Our <span className="text-[#C9A962]">Services</span>
          </h2>
          <p
            className={`font-body text-[#666666] max-w-2xl mx-auto transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-6 blur-sm'
            }`}
            style={{
              transitionDelay: '200ms',
              transitionTimingFunction: 'var(--ease-smooth)',
            }}
          >
            Artistry in every detail. Experience our range of premium beauty services 
            designed to enhance your natural beauty.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isHovered = hoveredIndex === index;

            return (
              <div
                key={service.title}
                className={`group relative bg-white rounded-xl overflow-hidden shadow-lg card-lift transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{
                  transitionDelay: `${300 + index * 100}ms`,
                  transitionTimingFunction: 'var(--ease-expo-out)',
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className={`w-full h-full object-cover transition-transform duration-700 ${
                      isHovered ? 'scale-110' : 'scale-100'
                    }`}
                    style={{ transitionTimingFunction: 'var(--ease-smooth)' }}
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-[#343432]/80 via-[#343432]/40 to-transparent transition-opacity duration-500 ${
                      isHovered ? 'opacity-90' : 'opacity-70'
                    }`}
                  />
                  
                  {/* Icon Overlay */}
                  <div className="absolute bottom-4 left-4">
                    <div
                      className={`w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center transition-all duration-500 ${
                        isHovered ? 'bg-[#C9A962] rotate-[360deg]' : ''
                      }`}
                      style={{ transitionTimingFunction: 'var(--ease-spring)' }}
                    >
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-display text-xl text-[#343432]">
                      {service.title}
                    </h3>
                    <span className="font-body text-sm font-semibold text-[#C9A962]">
                      {service.price}
                    </span>
                  </div>
                  <p className="font-body text-sm text-[#666666] leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <a
                    href="#booking"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 font-body text-sm font-medium text-[#343432] hover:text-[#C9A962] transition-colors duration-300 group/link"
                  >
                    Book Now
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform duration-300" />
                  </a>
                </div>

                {/* Hover Border Effect */}
                <div
                  className={`absolute inset-0 border-2 border-[#C9A962] rounded-xl transition-opacity duration-400 pointer-events-none ${
                    isHovered ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{ transitionTimingFunction: 'var(--ease-smooth)' }}
                />
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div
          className={`text-center mt-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{
            transitionDelay: '900ms',
            transitionTimingFunction: 'var(--ease-expo-out)',
          }}
        >
          <a
            href="#booking"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#343432] text-white rounded-full font-body text-sm font-semibold hover:bg-[#C9A962] transition-colors duration-400"
            style={{ transitionTimingFunction: 'var(--ease-expo-out)' }}
          >
            View All Services
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
