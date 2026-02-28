import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToBooking = () => {
    const element = document.querySelector('#booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen w-full overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-salon.jpg"
          alt="Luxury salon interior"
          className={`w-full h-full object-cover transition-all duration-1500 ${
            isLoaded ? 'scale-100 opacity-100' : 'scale-110 opacity-0'
          }`}
          style={{ transitionTimingFunction: 'var(--ease-expo-out)' }}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#343432]/80 via-[#343432]/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#343432]/60 via-transparent to-[#343432]/30" />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-[#C9A962]/40 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-32">
          <div className="max-w-2xl">
            {/* Tagline */}
            <div
              className={`mb-6 transition-all duration-700 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: '400ms',
                transitionTimingFunction: 'var(--ease-expo-out)',
              }}
            >
              <span className="inline-block px-4 py-1.5 bg-[#C9A962]/20 border border-[#C9A962]/40 rounded-full text-[#C9A962] font-body text-sm tracking-widest uppercase">
                Luxury Beauty Salon
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl text-white leading-tight mb-6">
              <span
                className={`block transition-all duration-800 ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{
                  transitionDelay: '600ms',
                  transitionTimingFunction: 'var(--ease-expo-out)',
                }}
              >
                Where Beauty
              </span>
              <span
                className={`block transition-all duration-800 ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{
                  transitionDelay: '750ms',
                  transitionTimingFunction: 'var(--ease-expo-out)',
                }}
              >
                Becomes{' '}
                <span className="text-[#C9A962] shimmer">Art</span>
              </span>
            </h1>

            {/* Subheadline */}
            <p
              className={`font-body text-lg text-white/80 leading-relaxed mb-10 max-w-lg transition-all duration-600 ${
                isLoaded ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-8 blur-sm'
              }`}
              style={{
                transitionDelay: '900ms',
                transitionTimingFunction: 'var(--ease-smooth)',
              }}
            >
              Experience the perfect blend of luxury and artistry. Our master
              stylists create looks that transcend trends and celebrate your
              unique essence.
            </p>

            {/* CTA Buttons */}
            <div
              className={`flex flex-wrap gap-4 transition-all duration-700 ${
                isLoaded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
              }`}
              style={{
                transitionDelay: '1100ms',
                transitionTimingFunction: 'var(--ease-elastic)',
              }}
            >
              <button
                onClick={scrollToBooking}
                className="group px-8 py-4 bg-[#C9A962] text-white rounded-full font-body text-sm font-semibold tracking-wide hover:bg-[#b8994f] transition-all duration-400 flex items-center gap-2 shadow-lg shadow-[#C9A962]/30 hover:shadow-xl hover:shadow-[#C9A962]/40 hover:-translate-y-1"
                style={{ transitionTimingFunction: 'var(--ease-spring)' }}
              >
                Book Appointment
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-8 py-4 border border-white/40 text-white rounded-full font-body text-sm font-semibold tracking-wide hover:bg-white hover:text-[#343432] transition-all duration-400"
                style={{ transitionTimingFunction: 'var(--ease-expo-out)' }}
              >
                Explore Services
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#FAF9F7] to-transparent" />
      
      {/* Scroll Indicator */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-700 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
        style={{
          transitionDelay: '1500ms',
          transitionTimingFunction: 'var(--ease-expo-out)',
        }}
      >
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-white/60 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
