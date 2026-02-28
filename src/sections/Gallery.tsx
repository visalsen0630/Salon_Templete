import { useEffect, useRef, useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

interface GalleryImage {
  src: string;
  alt: string;
  span: string;
}

const galleryImages: GalleryImage[] = [
  { src: '/images/hairstyling.jpg', alt: 'Professional hairstyling', span: 'col-span-2 row-span-2' },
  { src: '/images/makeup.jpg', alt: 'Makeup application', span: 'col-span-1 row-span-1' },
  { src: '/images/facial-treatment.jpg', alt: 'Facial treatment', span: 'col-span-1 row-span-2' },
  { src: '/images/hair-coloring.jpg', alt: 'Hair coloring', span: 'col-span-1 row-span-1' },
  { src: '/images/manicure.jpg', alt: 'Manicure service', span: 'col-span-2 row-span-1' },
  { src: '/images/elegant-hairstyle.jpg', alt: 'Elegant hairstyle', span: 'col-span-1 row-span-1' },
  { src: '/images/salon-stylist.jpg', alt: 'Salon stylist at work', span: 'col-span-1 row-span-1' },
  { src: '/images/luxury-salon.jpg', alt: 'Luxury salon interior', span: 'col-span-2 row-span-1' },
];

const Gallery = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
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

  // Lock body scroll when lightbox is open
  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedImage]);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-[#FAF9F7] overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-[#E8E3DA]/40 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span
            className={`inline-block font-body text-sm text-[#C9A962] tracking-widest uppercase mb-4 transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionTimingFunction: 'var(--ease-expo-out)' }}
          >
            Our Work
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
            Our <span className="text-[#C9A962]">Gallery</span>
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
            A glimpse into our world of beauty. Browse through our collection of 
            transformations and get inspired for your next visit.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`relative overflow-hidden rounded-lg cursor-pointer group ${image.span}`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => setSelectedImage(image)}
            >
              <div
                className={`relative w-full h-full transition-all duration-700 ${
                  isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                }`}
                style={{
                  transitionDelay: `${200 + index * 100}ms`,
                  transitionTimingFunction: 'var(--ease-expo-out)',
                }}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className={`w-full h-full object-cover transition-all duration-700 ${
                    hoveredIndex === index ? 'scale-110' : 'scale-100'
                  } ${
                    hoveredIndex !== null && hoveredIndex !== index ? 'opacity-70' : 'opacity-100'
                  }`}
                  style={{ transitionTimingFunction: 'var(--ease-smooth)' }}
                />
                
                {/* Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-[#343432]/70 via-transparent to-transparent transition-opacity duration-500 ${
                    hoveredIndex === index ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                
                {/* Zoom Icon */}
                <div
                  className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
                    hoveredIndex === index ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center transform transition-transform duration-500 hover:scale-110">
                    <ZoomIn className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Caption */}
                <div
                  className={`absolute bottom-0 left-0 right-0 p-4 transition-all duration-500 ${
                    hoveredIndex === index ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                  }`}
                  style={{ transitionTimingFunction: 'var(--ease-expo-out)' }}
                >
                  <p className="font-body text-sm text-white">{image.alt}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#343432]/95 backdrop-blur-lg"
          onClick={() => setSelectedImage(null)}
        >
          {/* Close Button */}
          <button
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors duration-300"
            onClick={() => setSelectedImage(null)}
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {/* Image */}
          <div
            className="relative max-w-5xl max-h-[85vh] animate-in fade-in zoom-in duration-500"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
            />
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#343432]/80 to-transparent rounded-b-lg">
              <p className="font-body text-white text-center">{selectedImage.alt}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
