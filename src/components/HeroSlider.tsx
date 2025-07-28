import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      image: "https://images.unsplash.com/photo-1544347481-6d069ca4529a?w=1200&h=600&fit=crop",
      title: "Professional Boxing Gloves",
      subtitle: "Premium quality for champions"
    },
    {
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=600&fit=crop",
      title: "Heavy Bags & Equipment",
      subtitle: "Build strength and technique"
    },
    {
      image: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=1200&h=600&fit=crop",
      title: "Training Gear",
      subtitle: "Everything you need to excel"
    },
    {
      image: "https://images.unsplash.com/photo-1526401485004-46910ecc8e51?w=1200&h=600&fit=crop",
      title: "Protective Equipment",
      subtitle: "Safety first, performance always"
    },
    {
      image: "https://images.unsplash.com/photo-1506606401543-2e73709cebb4?w=1200&h=600&fit=crop",
      title: "Competition Ready",
      subtitle: "Gear trusted by professionals"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-transform duration-1000 ease-in-out ${
            index === currentSlide ? 'translate-x-0' : 'translate-x-full'
          }`}
          style={{
            transform: `translateX(${(index - currentSlide) * 100}%)`
          }}
        >
          <div
            className="w-full h-full bg-cover bg-center relative"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-0 flex items-center justify-center text-center">
              <div className="max-w-4xl px-4">
                <h2 className="text-5xl md:text-7xl font-bold text-white mb-4 animate-slide-up">
                  {slide.title}
                </h2>
                <p className="text-xl md:text-2xl text-gray-200 mb-8 animate-slide-up">
                  {slide.subtitle}
                </p>
                <Button
                  size="lg"
                  className="bg-gold hover:bg-gold-dark text-black text-lg px-8 py-4 animate-slide-up"
                >
                  Shop Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Buttons */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/20 hover:bg-black/40 text-white"
        onClick={prevSlide}
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>
      
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/20 hover:bg-black/40 text-white"
        onClick={nextSlide}
      >
        <ChevronRight className="h-6 w-6" />
      </Button>

      {/* Dots Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-gold' : 'bg-white/50'
            }`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </div>
  );
};