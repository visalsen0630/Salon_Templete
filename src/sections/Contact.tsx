import { useEffect, useRef, useState } from 'react';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from 'lucide-react';

const Contact = () => {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      content: '123 Beauty Lane, Style City, SC 12345',
      href: '#',
    },
    {
      icon: Phone,
      title: 'Call Us',
      content: '(555) 123-4567',
      href: 'tel:+15551234567',
    },
    {
      icon: Mail,
      title: 'Email Us',
      content: 'hello@beautysalon.com',
      href: 'mailto:hello@beautysalon.com',
    },
    {
      icon: Clock,
      title: 'Opening Hours',
      content: 'Mon-Sat: 9AM-7PM | Sun: 10AM-5PM',
      href: '#',
    },
  ];

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-[#FAF9F7] overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#E8E3DA]/40 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span
            className={`inline-block font-body text-sm text-[#C9A962] tracking-widest uppercase mb-4 transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionTimingFunction: 'var(--ease-expo-out)' }}
          >
            Get in Touch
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
            Contact <span className="text-[#C9A962]">Us</span>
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
            We'd love to hear from you. Reach out for appointments, inquiries, 
            or just to say hello.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {contactInfo.map((item, index) => {
            const Icon = item.icon;
            return (
              <a
                key={item.title}
                href={item.href}
                className={`group bg-white rounded-xl p-6 shadow-lg card-lift transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{
                  transitionDelay: `${300 + index * 100}ms`,
                  transitionTimingFunction: 'var(--ease-expo-out)',
                }}
              >
                <div className="w-14 h-14 rounded-full bg-[#C9A962]/10 flex items-center justify-center mb-4 group-hover:bg-[#C9A962] transition-colors duration-400">
                  <Icon className="w-6 h-6 text-[#C9A962] group-hover:text-white transition-colors duration-400" />
                </div>
                <h3 className="font-display text-xl text-[#343432] mb-2">
                  {item.title}
                </h3>
                <p className="font-body text-sm text-[#666666] group-hover:text-[#343432] transition-colors duration-300">
                  {item.content}
                </p>
              </a>
            );
          })}
        </div>

        {/* Social Links */}
        <div
          className={`flex justify-center gap-4 mt-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{
            transitionDelay: '700ms',
            transitionTimingFunction: 'var(--ease-expo-out)',
          }}
        >
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="w-12 h-12 rounded-full bg-[#343432] flex items-center justify-center hover:bg-[#C9A962] transition-all duration-400 hover:scale-110"
                style={{ transitionTimingFunction: 'var(--ease-spring)' }}
              >
                <Icon className="w-5 h-5 text-white" />
              </a>
            );
          })}
        </div>

        {/* Map Placeholder */}
        <div
          className={`mt-16 rounded-2xl overflow-hidden shadow-xl transition-all duration-800 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
          style={{
            transitionDelay: '800ms',
            transitionTimingFunction: 'var(--ease-expo-out)',
          }}
        >
          <div className="relative h-64 lg:h-80 bg-[#E8E3DA] flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-[#C9A962] mx-auto mb-4" />
              <p className="font-display text-xl text-[#343432]">123 Beauty Lane</p>
              <p className="font-body text-[#666666]">Style City, SC 12345</p>
            </div>
            {/* Decorative Map Grid */}
            <div className="absolute inset-0 opacity-10">
              <div
                className="w-full h-full"
                style={{
                  backgroundImage: `
                    linear-gradient(to right, #343432 1px, transparent 1px),
                    linear-gradient(to bottom, #343432 1px, transparent 1px)
                  `,
                  backgroundSize: '40px 40px',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
