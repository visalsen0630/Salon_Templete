import { Heart } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  const services = [
    'Hair Styling',
    'Hair Coloring',
    'Nail Services',
    'Skin Care',
    'Bridal',
  ];

  return (
    <footer className="relative bg-[#343432] overflow-hidden">
      {/* Animated Top Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C9A962] to-transparent" />

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#home');
              }}
              className="inline-block font-display text-3xl text-white mb-4 hover:text-[#C9A962] transition-colors duration-300"
            >
              Your Logo
            </a>
            <p className="font-body text-sm text-white/60 leading-relaxed mb-6">
              Where beauty becomes art. Experience luxury and transformation 
              at our award-winning salon.
            </p>
            <div className="flex items-center gap-2 text-white/40">
              <Heart className="w-4 h-4 text-[#C9A962]" />
              <span className="font-body text-xs">Made with passion</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="font-body text-sm text-white/60 hover:text-[#C9A962] transition-colors duration-300 underline-draw"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-lg text-white mb-6">Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('#services');
                    }}
                    className="font-body text-sm text-white/60 hover:text-[#C9A962] transition-colors duration-300 underline-draw"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-lg text-white mb-6">Contact</h4>
            <div className="space-y-4">
              <div>
                <p className="font-body text-sm text-white/40 mb-1">Address</p>
                <p className="font-body text-sm text-white/80">
                  123 Beauty Lane<br />
                  Style City, SC 12345
                </p>
              </div>
              <div>
                <p className="font-body text-sm text-white/40 mb-1">Phone</p>
                <a
                  href="tel:+15551234567"
                  className="font-body text-sm text-white/80 hover:text-[#C9A962] transition-colors duration-300"
                >
                  (555) 123-4567
                </a>
              </div>
              <div>
                <p className="font-body text-sm text-white/40 mb-1">Email</p>
                <a
                  href="mailto:hello@beautysalon.com"
                  className="font-body text-sm text-white/80 hover:text-[#C9A962] transition-colors duration-300"
                >
                  hello@beautysalon.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-body text-xs text-white/40 text-center md:text-left">
              © {new Date().getFullYear()} Your Logo. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a
                href="#"
                className="font-body text-xs text-white/40 hover:text-[#C9A962] transition-colors duration-300"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="font-body text-xs text-white/40 hover:text-[#C9A962] transition-colors duration-300"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
