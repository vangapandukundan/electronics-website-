import React, { useState, useEffect, useContext, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import SafeImage from './SafeImage';
import { ArrowRight, ArrowLeft } from 'lucide-react';

export default function Hero() {
  const { setSelectedCategory, setSearchQuery } = useContext(ShopContext);
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [parallaxY, setParallaxY] = useState(0);
  const heroRef = useRef(null);

  const slides = [
    {
      title: "iPhone 14 Pro Max",
      subtitle: "Mid-Year Special Promotion",
      tagline: "Power to the Pro",
      desc: "Experience the magic of Dynamic Island, a 48MP main camera, and groundbreaking A16 Bionic performance.",
      btnText: "Shop Mobile",
      category: "Cell Phones & Accessories",
      image: "https://images.unsplash.com/photo-1678652197831-2d180705cd2c?w=1000&q=80"
    },
    {
      title: "HP Spectre x360",
      subtitle: "New Premium Release",
      tagline: "Redefining Convertible Laptops",
      desc: "Immerse in breathtaking 4K OLED touch visuals backed by extreme 12th Gen Intel Core performance.",
      btnText: "Shop Laptops",
      category: "Computers & Laptops",
      image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=1000&q=80"
    },
    {
      title: "Sony WH-1000XM5",
      subtitle: "Award-Winning Noise Cancellation",
      tagline: "Your World, Quieted",
      desc: "Dual processors and 8 microphones optimize noise cancellation dynamically, delivering unmatched sound details.",
      btnText: "Shop Headphones",
      category: "Audio & Headphones",
      image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=1000&q=80"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  // Parallax scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < window.innerHeight) {
          setParallaxY(window.scrollY * 0.15);
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleShopClick = (category) => {
    setSelectedCategory(category);
    setSearchQuery('');
    navigate('/shop');
  };

  const prev = () => setCurrentSlide(prev => (prev === 0 ? slides.length - 1 : prev - 1));
  const next = () => setCurrentSlide(prev => (prev + 1) % slides.length);

  return (
    <div ref={heroRef} className="relative w-full h-[350px] md:h-[450px] bg-slate-50 text-dark rounded-3xl overflow-hidden shadow-premium group border border-slate-200" role="region" aria-label="Featured product slider">
      {/* Slides wrapper */}
      <div className="w-full h-full relative">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 flex items-center justify-between ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
            aria-hidden={index !== currentSlide}
          >
            {/* Background Image with Light Overlay + Parallax */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent z-0" />
            <div
              className="absolute inset-0 w-full h-full z-[-1]"
              style={{ transform: `translateY(${parallaxY}px) scale(1.1)` }}
            >
              <SafeImage
                src={slide.image} 
                alt={slide.title} 
                className="w-full h-full object-cover transition-transform duration-[7000ms] group-hover:scale-100" 
              />
            </div>

            {/* Slide Content */}
            <div className="relative z-10 px-8 md:px-16 max-w-lg md:max-w-xl text-left select-none">
              <span className="text-[10px] md:text-xs font-extrabold uppercase tracking-widest text-accent mb-2.5 md:mb-3.5 block bg-accent/20 border border-accent/20 py-1 px-3 rounded-full w-max clay-badge">
                {slide.subtitle}
              </span>
              <h2 className="text-3xl md:text-5xl font-black text-dark leading-tight mb-2 md:mb-3 tracking-tight">
                {slide.title}
              </h2>
              <p className="text-sm md:text-lg text-primary font-bold mb-2 md:mb-4">
                {slide.tagline}
              </p>
              <p className="text-xs md:text-sm text-slate-500 mb-6 leading-relaxed hidden sm:block font-medium">
                {slide.desc}
              </p>
              <button
                onClick={() => handleShopClick(slide.category)}
                className="clay-btn clay-btn-primary px-6 py-3 text-xs flex items-center gap-2 hover:gap-3 shadow-lg"
              >
                <span>{slide.btnText}</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button 
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/95 text-slate-800 hover:bg-primary hover:text-white w-10 h-10 rounded-full flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-all z-20 focus:outline-none clay-btn"
        aria-label="Previous Slide"
      >
        <ArrowLeft size={16} />
      </button>
      <button 
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/95 text-slate-800 hover:bg-primary hover:text-white w-10 h-10 rounded-full flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-all z-20 focus:outline-none clay-btn"
        aria-label="Next Slide"
      >
        <ArrowRight size={16} />
      </button>

      {/* Dots Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20" role="tablist" aria-label="Slide indicators">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentSlide ? 'w-6 bg-primary' : 'w-2 bg-slate-300 hover:bg-slate-400'
            }`}
            aria-label={`Go to slide ${index + 1}`}
            aria-selected={index === currentSlide}
            role="tab"
          />
        ))}
      </div>
    </div>
  );
}
