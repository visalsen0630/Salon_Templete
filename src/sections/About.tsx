import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-[#FAF9F7] overflow-hidden"
    >
      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #343432 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Column */}
          <div
            className={`relative transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
            style={{ transitionTimingFunction: 'var(--ease-expo-out)' }}
          >
            {/* Decorative Frame */}
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-[#C9A962]/30 rounded-lg" />
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-[#E8E3DA] rounded-lg" />
            
            {/* Main Image */}
            <div className="relative rounded-lg overflow-hidden shadow-2xl img-zoom">
              <img
                src="/images/salon-interior.jpg"
                alt="Luxury salon interior"
                className="w-full h-[500px] lg:h-[600px] object-cover"
              />
              {/* Subtle Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#343432]/20 to-transparent" />
            </div>

            {/* Floating Badge */}
            <div
              className={`absolute -bottom-6 -right-6 lg:right-8 bg-white rounded-lg shadow-xl p-6 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: '600ms',
                transitionTimingFunction: 'var(--ease-spring)',
              }}
            >
              <div className="text-center">
                <span className="block font-display text-4xl text-[#C9A962]">10+</span>
                <span className="block font-body text-sm text-[#666666] mt-1">Years of<br />Excellence</span>
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div className="lg:pl-8">
            {/* Section Label */}
            <div
              className={`transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{
                transitionDelay: '200ms',
                transitionTimingFunction: 'var(--ease-expo-out)',
              }}
            >
              <span className="inline-block font-body text-sm text-[#C9A962] tracking-widest uppercase mb-4">
                About Us
              </span>
            </div>

            {/* Headline */}
            <h2
              className={`font-display text-4xl lg:text-5xl text-[#343432] leading-tight mb-6 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: '300ms',
                transitionTimingFunction: 'var(--ease-expo-out)',
              }}
            >
              A Sanctuary of<br />
              <span className="text-[#C9A962]">Style</span>
            </h2>

            {/* Body Text */}
            <div className="space-y-4 mb-8">
              <p
                className={`font-body text-[#666666] leading-relaxed transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                }`}
                style={{
                  transitionDelay: '450ms',
                  transitionTimingFunction: 'var(--ease-expo-out)',
                }}
              >
                For over a decade, we've been more than a salon—we're a destination 
                for transformation. Our team of award-winning stylists combines 
                technical mastery with artistic vision to create looks that are 
                uniquely yours.
              </p>
              <p
                className={`font-body text-[#666666] leading-relaxed transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                }`}
                style={{
                  transitionDelay: '550ms',
                  transitionTimingFunction: 'var(--ease-expo-out)',
                }}
              >
                Every service begins with a consultation, ensuring we understand 
                not just what you want, but who you are. From classic elegance to 
                bold innovation, we craft beauty that tells your story.
              </p>
            </div>

            {/* Features */}
            <div
              className={`grid grid-cols-2 gap-4 mb-8 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: '650ms',
                transitionTimingFunction: 'var(--ease-expo-out)',
              }}
            >
              {[
                'Expert Stylists',
                'Premium Products',
                'Relaxing Ambiance',
                'Personalized Care',
              ].map((feature, index) => (
                <div
                  key={feature}
                  className="flex items-center gap-2"
                  style={{ animationDelay: `${700 + index * 100}ms` }}
                >
                  <div className="w-2 h-2 bg-[#C9A962] rounded-full" />
                  <span className="font-body text-sm text-[#343432]">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`group inline-flex items-center gap-2 font-body text-sm font-semibold text-[#343432] hover:text-[#C9A962] transition-all duration-400 underline-draw ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{
                transitionDelay: '750ms',
                transitionTimingFunction: 'var(--ease-expo-out)',
              }}
            >
              Discover Our Story
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
